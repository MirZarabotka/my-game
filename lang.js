/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║               ПОЧАТОК ФАЙЛУ СЛОВНИКА lang.js                 ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
export const TRANSLATIONS = {
    uk: {
        menu: '🏠 Меню',
        home: '🏠 На головну',
        wardrobe: 'Гардероб',
        rating: 'Рейтинг',
        bonus: 'Бонус',
        guide: 'Гайд',
        chat: 'Чат',
        training: 'Тренування',
        duels: 'Дуелі',
        league_title: 'Ліга Гравців',
        tournaments: 'Турніри',
        settings_title: 'Налаштування',
        sound_crowd: 'Звук трибун',
        admin_panel: 'Адмін-панель',
        loading_stadium: 'Завантаження стадіону...',
        maint_title: 'Технічні роботи',
        maint_text: 'Ведуться технічні покращення. Скоро повернемося!',
        wins_word: 'перемог',
        bonus_ready: '+150 💰',
        bonus_claimed: 'Отримано!',
        leagues: [
            'Дворовий футболіст',
            'Аматорська ліга',
            'Міський чемпіонат',
            'Друга ліга',
            'Перша ліга',
            'Прем’єр-ліга',
            'Ліга Чемпіонів',
            'Легенда світу'
        ]
    },
    en: {
        menu: '🏠 Menu',
        home: '🏠 Home',
        wardrobe: 'Wardrobe',
        rating: 'Rating',
        bonus: 'Bonus',
        guide: 'Guide',
        chat: 'Chat',
        training: 'Training',
        duels: 'Duels',
        league_title: 'Players League',
        tournaments: 'Tournaments',
        settings_title: 'Settings',
        sound_crowd: 'Stadium Sound',
        admin_panel: 'Admin Panel',
        loading_stadium: 'Loading stadium...',
        maint_title: 'Maintenance',
        maint_text: 'Technical improvements are underway. Back soon!',
        wins_word: 'wins',
        bonus_ready: '+150 💰',
        bonus_claimed: 'Claimed!',
        leagues: [
            'Street Footballer',
            'Amateur League',
            'City Championship',
            'Second Division',
            'First Division',
            'Premier League',
            'Champions League',
            'World Legend'
        ]
    },
    es: {
        menu: '🏠 Menú',
        home: '🏠 Inicio',
        wardrobe: 'Vestuario',
        rating: 'Clasificación',
        bonus: 'Bono',
        guide: 'Guía',
        chat: 'Chat',
        training: 'Entrenamiento',
        duels: 'Duelos',
        league_title: 'Liga de Jugadores',
        tournaments: 'Torneos',
        settings_title: 'Ajustes',
        sound_crowd: 'Sonido del estadio',
        admin_panel: 'Panel Admin',
        loading_stadium: 'Cargando estadio...',
        maint_title: 'Mantenimiento',
        maint_text: 'Se están realizando mejoras técnicas. ¡Volvemos pronto!',
        wins_word: 'victorias',
        bonus_ready: '+150 💰',
        bonus_claimed: '¡Recibido!',
        leagues: [
            'Futbolista callejero',
            'Liga Amateur',
            'Campeonato Municipal',
            'Segunda División',
            'Primera División',
            'Liga Premier',
            'Liga de Campeones',
            'Leyenda Mundial'
        ]
    },
    ar: {
        menu: '🏠 القائمة',
        home: '🏠 الرئيسية',
        wardrobe: 'خزانة الملابس',
        rating: 'التصنيف',
        bonus: 'مكافأة',
        guide: 'الدليل',
        chat: 'الدردشة',
        training: 'التدريب',
        duels: 'المبارزات',
        league_title: 'دوري اللاعبين',
        tournaments: 'البطولات',
        settings_title: 'الإعدادات',
        sound_crowd: 'صوت الملعب',
        admin_panel: 'لوحة الإدارة',
        loading_stadium: 'جارٍ تحميل الملعب...',
        maint_title: 'صيانة تقنية',
        maint_text: 'تُجرى تحسينات تقنية حاليًا. سنعود قريبًا!',
        wins_word: 'انتصارات',
        bonus_ready: '+150 💰',
        bonus_claimed: 'تم الاستلام!',
        leagues: [
            'لاعب شوارع',
            'دوري الهواة',
            'بطولة المدينة',
            'الدرجة الثانية',
            'الدرجة الأولى',
            'الدوري الممتاز',
            'دوري الأبطال',
            'أسطورة العالم'
        ]
    },
    ru: {
        menu: '🏠 Меню',
        home: '🏠 На головну',
        wardrobe: 'Гардероб',
        rating: 'Рейтинг',
        bonus: 'Бонус',
        guide: 'Гайд',
        chat: 'Чат',
        training: 'Тренировка',
        duels: 'Дуэли',
        league_title: 'Лига Игроков',
        tournaments: 'Турниры',
        settings_title: 'Настройки',
        sound_crowd: 'Звук трибун',
        admin_panel: 'Админ-панель',
        loading_stadium: 'Загрузка стадіона...',
        maint_title: 'Технические работы',
        maint_text: 'Ведутся технические улучшения. Скоро вернёмся!',
        wins_word: 'побед',
        bonus_ready: '+150 💰',
        bonus_claimed: 'Получено!',
        leagues: [
            'Дворовый футболист',
            'Любительская лига',
            'Городской чемпионат',
            'Вторая лига',
            'Первая лига',
            'Премьер-лига',
            'Лига Чемпионов',
            'Легенда мира'
        ]
    }
};

export function getLang() {
    return localStorage.getItem('app_lang') || 'uk';
}

export function setLang(langCode) {
    if (!TRANSLATIONS[langCode]) langCode = 'uk';
    localStorage.setItem('app_lang', langCode);
    applyTranslations();
}

export function t(key) {
    const lang = getLang();
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.uk[key] || key;
}

export function applyTranslations() {
    const lang = getLang();
    const isArabic = lang === 'ar';
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        el.textContent = t(key);
        el.dir = isArabic ? 'rtl' : 'ltr';
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        if (key) el.setAttribute('title', t(key));
    });
}
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                КІНЕЦЬ ФАЙЛУ СЛОВНИКА lang.js                 ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
