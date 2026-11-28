// duel-api.js
const DB_HOST = 'test-d54a5-default-rtdb.europe-west1.firebasedatabase.app';
export const FIREBASE_DB_URL = 'https://' + DB_HOST;

// Сюди вставте URL вашого Cloudflare Worker або сервера бота (якщо поки немає — залиште порожнім)
const BOT_WEBHOOK_URL = ''; 

export function fbRequest(method, path, bodyObj = null) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(method, `${FIREBASE_DB_URL}${path}`, true);
        xhr.timeout = 8000;
        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    resolve(xhr.responseText ? JSON.parse(xhr.responseText) : null);
                } catch (e) {
                    resolve(null);
                }
            } else {
                reject(new Error(`HTTP ${xhr.status}`));
            }
        };
        xhr.onerror = () => reject(new Error('Помилка мережі'));
        xhr.ontimeout = () => reject(new Error('Таймаут бази'));
        xhr.send(bodyObj ? JSON.stringify(bodyObj) : null);
    });
}

// Відправка події в бота (виклик, прийняття, відхилення, фінал)
export async function sendBotNotification(eventType, targetPlayerId, payload = {}) {
    // Витягуємо чистий Telegram ID (наприклад з "tg_123456789" -> "123456789")
    const tgChatId = String(targetPlayerId || '').replace(/^tg_/, '');
    if (!tgChatId || tgChatId.startsWith('web_')) return;

    // 1. Записуємо чергу сповіщень у Firebase (якщо бот слухає базу)
    const notifId = `notif_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    await fbRequest('PUT', `/notifications/${notifId}.json`, {
        id: notifId,
        type: eventType, // 'challenge' | 'accepted' | 'declined' | 'finished'
        chatId: tgChatId,
        sent: false,
        createdAt: Date.now(),
        ...payload
    }).catch(() => {});

    // 2. Якщо є Webhook URL — шлемо одразу POST-запитом
    if (BOT_WEBHOOK_URL) {
        fetch(BOT_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: eventType, chatId: tgChatId, ...payload })
        }).catch(() => {});
    }
}

// Створити новий виклик на дуель
export async function createDuelChallenge(challenger, opponent, bet) {
    const now = Date.now();
    const duelId = `duel_${now}_${Math.floor(Math.random() * 1000)}`;
    const duelData = {
        id: duelId,
        status: 'pending', // pending -> active -> finished | declined | expired
        bet: Number(bet),
        createdAt: now,
        expiresAt: now + 12 * 60 * 60 * 1000, // 12 годин на відповідь
        challenger: {
            id: challenger.id,
            name: challenger.name,
            kit: challenger.kit || {},
            played: false,
            score: 0,
            shots: []
        },
        opponent: {
            id: opponent.id,
            name: opponent.name,
            kit: opponent.kit || {},
            played: false,
            score: 0,
            shots: []
        },
        winnerId: null,
        rewardClaimed: {}
    };

    await fbRequest('PUT', `/duels/${duelId}.json`, duelData);
    await sendBotNotification('challenge', opponent.id, {
        duelId,
        fromName: challenger.name,
        bet: Number(bet)
    });

    return duelData;
}

// Прийняти або відхилити дуель
export async function respondToDuel(duel, accept, responderCoins) {
    if (!accept) {
        await fbRequest('PATCH', `/duels/${duel.id}.json`, { status: 'declined' });
        await sendBotNotification('declined', duel.challenger.id, {
            duelId: duel.id,
            byName: duel.opponent.name,
            bet: duel.bet
        });
        return { status: 'declined' };
    }

    if (responderCoins < duel.bet) {
        throw new Error('Недостатньо монет для прийняття дуелі!');
    }

    const updated = {
        status: 'active',
        expiresAt: Date.now() + 12 * 60 * 60 * 1000 // Нові 12 годин на пробиття 15 ударів
    };
    await fbRequest('PATCH', `/duels/${duel.id}.json`, updated);
    await sendBotNotification('accepted', duel.challenger.id, {
        duelId: duel.id,
        byName: duel.opponent.name,
        bet: duel.bet
    });

    return { ...duel, ...updated };
}
