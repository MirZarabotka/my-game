
/* === ЧАСТИНА 2 з 4: shop.js (1/3) === */
import { CATALOG, NUMBER_COLORS } from './shop-catalog.js';
import { initShop3D } from './shop-3d.js';
import { getLang } from './lang.js';

const DB_HOST = 'test-d54a5-default-rtdb.europe-west1.firebasedatabase.app';
const FIREBASE_DB_URL = 'https://' + DB_HOST;

function shopFbRequest(method, path, bodyObj = null) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open(method, `${FIREBASE_DB_URL}${path}`, true);
        xhr.timeout = 8000;
        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                try { resolve(xhr.responseText ? JSON.parse(xhr.responseText) : null); }
                catch (e) { resolve(null); }
            } else {
                reject(new Error(`HTTP ${xhr.status}`));
            }
        };
        xhr.onerror = () => reject(new Error('Network error'));
        xhr.ontimeout = () => reject(new Error('Timeout'));
        xhr.send(bodyObj ? JSON.stringify(bodyObj) : null);
    });
}

const SHOP_TEXTS = {
    uk: {
        back: '← На головну', swipe: '↔ Крути пальцем',
        tJerseys: '👕 Футболки', tShorts: '🩳 Шорти', tBoots: '👟 Бутси',
        tGloves: '🧤 Рукавиці', tBalls: "⚽ М'ячі", tNumber: '#️⃣ Номер',
        equipped: 'Одягнено ✓', equip: 'Одягнути 👕', saved: 'Збережено ✓',
        buyFor: 'Купити за 💰', notEnough: 'Не вистачає монет! Зіграй матч ⚽',
        boughtMsg: 'Куплено та одягнено:', equippedMsg: 'Одягнено:',
        cardEquipped: '✓ Одягнено', cardEquip: '👕 Одягти',
        backNumTitle: 'Номер на спині: #', numColorLbl: 'Колір номера на спині:', numPickLbl: 'Обери номер (1 – 99):'
    },
    en: {
        back: '← Main Menu', swipe: '↔ Swipe to rotate',
        tJerseys: '👕 Jerseys', tShorts: '🩳 Shorts', tBoots: '👟 Boots',
        tGloves: '🧤 Gloves', tBalls: '⚽ Balls', tNumber: '#️⃣ Number',
        equipped: 'Equipped ✓', equip: 'Equip 👕', saved: 'Saved ✓',
        buyFor: 'Buy for 💰', notEnough: 'Not enough coins! Play a match ⚽',
        boughtMsg: 'Purchased & equipped:', equippedMsg: 'Equipped:',
        cardEquipped: '✓ Equipped', cardEquip: '👕 Equip',
        backNumTitle: 'Back Number: #', numColorLbl: 'Back number color:', numPickLbl: 'Choose number (1 – 99):'
    },
    es: {
        back: '← Menú principal', swipe: '↔ Desliza para girar',
        tJerseys: '👕 Camisetas', tShorts: '🩳 Pantalones', tBoots: '👟 Botas',
        tGloves: '🧤 Guantes', tBalls: '⚽ Balones', tNumber: '#️⃣ Dorsal',
        equipped: 'Equipado ✓', equip: 'Equipar 👕', saved: 'Guardado ✓',
        buyFor: 'Comprar por 💰', notEnough: '¡Faltan monedas! Juega un partido ⚽',
        boughtMsg: 'Comprado y equipado:', equippedMsg: 'Equipado:',
        cardEquipped: '✓ Equipado', cardEquip: '👕 Equipar',
        backNumTitle: 'Dorsal: #', numColorLbl: 'Color del dorsal:', numPickLbl: 'Elige número (1 – 99):'
    },
    ar: {
        back: '← القائمة الرئيسية', swipe: '↔ اسحب للتدوير',
        tJerseys: '👕 قمصان', tShorts: '🩳 شورتات', tBoots: '👟 أحذية',
        tGloves: '🧤 قفازات', tBalls: '⚽ كرات', tNumber: '#️⃣ الرقم',
        equipped: 'مُجهز ✓', equip: 'تجهيز 👕', saved: 'محفوظ ✓',
        buyFor: 'شراء مقابل 💰', notEnough: 'لا توجد عملات كافية! العب مباراة ⚽',
        boughtMsg: 'تم الشراء والتجهيز:', equippedMsg: 'تم التجهيز:',
        cardEquipped: '✓ مُجهز', cardEquip: '👕 تجهيز',
        backNumTitle: 'رقم القميص: #', numColorLbl: 'لون الرقم:', numPickLbl: 'اختر الرقم (1 – 99):'
    },
    ru: {
        back: '← На главную', swipe: '↔ Крути пальцем',
        tJerseys: '👕 Футболки', tShorts: '🩳 Шорты', tBoots: '👟 Бутсы',
        tGloves: '🧤 Перчатки', tBalls: '⚽ Мячи', tNumber: '#️⃣ Номер',
        equipped: 'Надето ✓', equip: 'Надеть 👕', saved: 'Сохранено ✓',
        buyFor: 'Купить за 💰', notEnough: 'Не хватает монет! Сыграй матч ⚽',
        boughtMsg: 'Куплено и надето:', equippedMsg: 'Надето:',
        cardEquipped: '✓ Надето', cardEquip: '👕 Надеть',
        backNumTitle: 'Номер на спине: #', numColorLbl: 'Цвет номера на спине:', numPickLbl: 'Выбери номер (1 – 99):'
    }
};
/* === КІНЕЦЬ ЧАСТИНИ 2 з 4 === */
/* === ЧАСТИНА 3 з 4: shop.js (2/3) === */
const curLang = getLang();
const SHT = SHOP_TEXTS[curLang] || SHOP_TEXTS.uk;

document.getElementById('btn-back-home').textContent = SHT.back;
document.getElementById('swipe-hint').textContent = SHT.swipe;
document.getElementById('tab-jerseys').textContent = SHT.tJerseys;
document.getElementById('tab-shorts').textContent = SHT.tShorts;
document.getElementById('tab-boots').textContent = SHT.tBoots;
document.getElementById('tab-gloves').textContent = SHT.tGloves;
document.getElementById('tab-balls').textContent = SHT.tBalls;
document.getElementById('tab-number').textContent = SHT.tNumber;

if (localStorage.getItem('player_coins') === null) {
    localStorage.setItem('player_coins', '500');
}

const defaultOwned = ['j1', 's1', 'b1', 'g1', 'ball1'];
let ownedItems = JSON.parse(localStorage.getItem('owned_items') || 'null') || defaultOwned;

const state = {
    coins: parseInt(localStorage.getItem('player_coins'), 10),
    jerseys: localStorage.getItem('eq_jerseys') || 'j1',
    shorts: localStorage.getItem('eq_shorts') || 's1',
    boots: localStorage.getItem('eq_boots') || 'b1',
    gloves: localStorage.getItem('eq_gloves') || 'g1',
    balls: localStorage.getItem('eq_balls') || 'ball1',
    number: localStorage.getItem('eq_number') || '10',
    numColor: localStorage.getItem('eq_numColor') || '#ffffff',
    activeTab: 'jerseys',
    preview: {
        jerseys: localStorage.getItem('eq_jerseys') || 'j1',
        shorts: localStorage.getItem('eq_shorts') || 's1',
        boots: localStorage.getItem('eq_boots') || 'b1',
        gloves: localStorage.getItem('eq_gloves') || 'g1',
        balls: localStorage.getItem('eq_balls') || 'ball1'
    }
};

function syncKitToFirebase() {
    const pid = localStorage.getItem('tg_player_id');
    if (!pid) return;
    shopFbRequest('PATCH', `/players/${pid}.json`, {
        coins: state.coins,
        kit: {
            jersey: state.jerseys, shorts: state.shorts, boots: state.boots,
            gloves: state.gloves, ball: state.balls, number: state.number, numColor: state.numColor
        },
        updatedAt: Date.now()
    }).catch(() => {});
}

const shop3D = initShop3D(state);

function updateCoinsUI() {
    document.getElementById('coins-display').innerText = `💰 ${state.coins}`;
}
updateCoinsUI();

(async function loadFreshCoins() {
    const pid = localStorage.getItem('tg_player_id');
    if (!pid) return;
    try {
        const pData = await shopFbRequest('GET', `/players/${pid}.json`);
        if (pData && typeof pData.coins === 'number') {
            state.coins = pData.coins;
            localStorage.setItem('player_coins', String(pData.coins));
            updateCoinsUI();
        }
    } catch (e) {}
})();

function showToast(text, isSuccess = false) {
    const toast = document.getElementById('toast');
    toast.innerText = text;
    toast.style.background = isSuccess ? '#16a34a' : '#ef4444';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
}

function updateTopPreviewPanel(tabName, item) {
    const titleEl = document.getElementById('preview-title');
    const actionBtn = document.getElementById('preview-action-btn');
    titleEl.innerText = item.name;

    const isEquipped = state[tabName] === item.id;
    const isOwned = ownedItems.includes(item.id);

    if (isEquipped) {
        actionBtn.innerText = SHT.equipped;
        actionBtn.className = 'action-btn equipped';
        actionBtn.onclick = null;
    } else if (isOwned) {
        actionBtn.innerText = SHT.equip;
        actionBtn.className = 'action-btn equip';
        actionBtn.onclick = () => {
            state[tabName] = item.id;
            localStorage.setItem(`eq_${tabName}`, item.id);
            syncKitToFirebase();
            showToast(`${SHT.equippedMsg} ${item.name}`, true);
            renderTab(tabName);
        };
    } else {
        const canAfford = state.coins >= item.price;
        actionBtn.innerText = `${SHT.buyFor} ${item.price}`;
        actionBtn.className = `action-btn ${canAfford ? 'buy' : 'no-coins'}`;
        actionBtn.onclick = () => {
            if (state.coins < item.price) {
                showToast(SHT.notEnough);
                return;
            }
            state.coins -= item.price;
            localStorage.setItem('player_coins', String(state.coins));
            updateCoinsUI();

            ownedItems.push(item.id);
            localStorage.setItem('owned_items', JSON.stringify(ownedItems));

            state[tabName] = item.id;
            localStorage.setItem(`eq_${tabName}`, item.id);
            syncKitToFirebase();

            showToast(`${SHT.boughtMsg} ${item.name}!`, true);
            renderTab(tabName);
        };
    }
}
/* === КІНЕЦЬ ЧАСТИНИ 3 з 4 === */
/* === ЧАСТИНА 4 з 4: shop.js (3/3) === */
function renderTab(tabName) {
    state.activeTab = tabName;
    const scrollContainer = document.getElementById('items-scroll');

    ['jerseys', 'shorts', 'boots', 'gloves', 'balls'].forEach(cat => {
        if (cat !== tabName) state.preview[cat] = state[cat];
    });

    if (tabName === 'number') {
        shop3D.faceBack();
        document.getElementById('preview-title').innerText = `${SHT.backNumTitle}${state.number}`;
        const actionBtn = document.getElementById('preview-action-btn');
        actionBtn.innerText = SHT.saved;
        actionBtn.className = 'action-btn equipped';
        actionBtn.onclick = null;

        scrollContainer.innerHTML = `<div class="number-panel">
            <h4>${SHT.numColorLbl}</h4>
            <div class="num-colors">
                ${NUMBER_COLORS.map(c => `<div class="num-color-dot" style="background:${c}; outline:${state.numColor === c ? '3px solid #22c55e' : 'none'}" data-ncol="${c}"></div>`).join('')}
            </div>
            <h4>${SHT.numPickLbl}</h4>
            <div class="num-grid">
                ${Array.from({ length: 99 }, (_, i) => i + 1).map(n => `
                    <button class="num-cell ${String(n) === state.number ? 'selected' : ''}" data-num="${n}">${n}</button>
                `).join('')}
            </div>
        </div>`;

        scrollContainer.querySelectorAll('.num-color-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                state.numColor = dot.dataset.ncol;
                localStorage.setItem('eq_numColor', state.numColor);
                shop3D.updateAppearance();
                syncKitToFirebase();
                renderTab('number');
            });
        });

        scrollContainer.querySelectorAll('.num-cell').forEach(cell => {
            cell.addEventListener('click', () => {
                state.number = cell.dataset.num;
                localStorage.setItem('eq_number', state.number);
                shop3D.updateAppearance();
                syncKitToFirebase();
                renderTab('number');
            });
        });

        shop3D.updateAppearance();
        return;
    }

    const list = CATALOG[tabName];
    const previewId = state.preview[tabName];
    const activeItem = list.find(x => x.id === previewId) || list.at(0);
    updateTopPreviewPanel(tabName, activeItem);

    const icons = { jerseys: '👕', shorts: '🩳', boots: '👟', gloves: '🧤', balls: '⚽' };

    scrollContainer.innerHTML = `<div class="items-grid">
        ${list.map(item => {
            const isEquipped = state[tabName] === item.id;
            const isOwned = ownedItems.includes(item.id);
            const isInspecting = previewId === item.id && !isEquipped;
            const bgStyle = item.css ? item.css : `linear-gradient(135deg, ${item.c1} 55%, ${item.c2} 55%)`;

            let btnClass = 'buy-btn';
            let btnText = `💰 ${item.price}`;
            if (isEquipped) {
                btnClass = 'equipped-btn';
                btnText = SHT.cardEquipped;
            } else if (isOwned) {
                btnClass = 'owned-btn';
                btnText = SHT.cardEquip;
            }

            return `
                <div class="card ${isEquipped ? 'equipped' : ''} ${isInspecting ? 'inspecting' : ''}" data-id="${item.id}">
                    <div class="card-icon" style="background: ${bgStyle};">${icons[tabName]}</div>
                    <div class="card-title">${item.name}</div>
                    <div class="card-desc">${item.desc}</div>
                    <button class="card-btn ${btnClass}">${btnText}</button>
                </div>
            `;
        }).join('')}
    </div>`;

    scrollContainer.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.id;
            if (ownedItems.includes(id)) {
                state[tabName] = id;
                state.preview[tabName] = id;
                localStorage.setItem(`eq_${tabName}`, id);
                syncKitToFirebase();
            } else {
                state.preview[tabName] = id;
            }
            shop3D.updateAppearance();
            renderTab(tabName);
        });
    });

    shop3D.updateAppearance();
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        state.preview[tab] = state[tab];
        renderTab(tab);
    });
});

renderTab('jerseys');
/* === КІНЕЦЬ ЧАСТИНИ 4 з 4 === */
