export const TRANSLATIONS = {
    uk: {
        menu: '🏠 Меню',
        home: '🏠 На головну',
        wardrobe: 'Гардероб',
        rating: 'Рейтинг',
        bonus: 'Бонус',
        guide: 'Гайд',
        chat: 'Чат',
        settings_title: '⚙️ Налаштування',
        sound_label: 'Звук трибун та ударів',
        volume_label: 'Гучність звуку',
        graphics_label: 'Висока графіка',
        lang_label: 'Мова інтерфейсу',
        my_duels: '⚔️ МОЇ ДУЕЛІ',
        tab_pending: '🔥 Прийняти',
        tab_outgoing: '📤 Мої запити',
        tab_active: '⚔️ Активні',
        tab_finished: '🏁 Завершені',
        challenge_btn: '➕ Викликати гравця з рейтингу',
        start_duel: '⚽ ПОЧАТИ ДУЕЛЬ',
        duels_list: '📋 До списку дуелей',
        loading: 'Завантаження...'
    },
    en: {
        menu: '🏠 Menu',
        home: '🏠 Home',
        wardrobe: 'Wardrobe',
        rating: 'Rating',
        bonus: 'Bonus',
        guide: 'Guide',
        chat: 'Chat',
        settings_title: '⚙️ Settings',
        sound_label: 'Stadium & Kick Sound',
        volume_label: 'Sound Volume',
        graphics_label: 'High Graphics',
        lang_label: 'Interface Language',
        my_duels: '⚔️ MY DUELS',
        tab_pending: '🔥 Incoming',
        tab_outgoing: '📤 Outgoing',
        tab_active: '⚔️ Active',
        tab_finished: '🏁 Finished',
        challenge_btn: '➕ Challenge from Rating',
        start_duel: '⚽ START DUEL',
        duels_list: '📋 Duels List',
        loading: 'Loading...'
    },
    es: {
        menu: '🏠 Menú',
        home: '🏠 Inicio',
        wardrobe: 'Vestuario',
        rating: 'Clasificación',
        bonus: 'Bono',
        guide: 'Guía',
        chat: 'Chat',
        settings_title: '⚙️ Ajustes',
        sound_label: 'Sonido del estadio y tiros',
        volume_label: 'Volumen del sonido',
        graphics_label: 'Gráficos altos',
        lang_label: 'Idioma de la interfaz',
        my_duels: '⚔️ MIS DUELOS',
        tab_pending: '🔥 Aceptar',
        tab_outgoing: '📤 Enviados',
        tab_active: '⚔️ Activos',
        tab_finished: '🏁 Finalizados',
        challenge_btn: '➕ Retar desde clasificación',
        start_duel: '⚽ EMPEZAR DUELO',
        duels_list: '📋 Lista de duelos',
        loading: 'Cargando...'
    },
    ar: {
        menu: '🏠 القائمة',
        home: '🏠 الرئيسية',
        wardrobe: 'خزانة الملابس',
        rating: 'التصنيف',
        bonus: 'مكافأة',
        guide: 'الدليل',
        chat: 'الدردشة',
        settings_title: '⚙️ الإعدادات',
        sound_label: 'صوت الملعب والتسديد',
        volume_label: 'مستوى الصوت',
        graphics_label: 'رسومات عالية',
        lang_label: 'لغة الواجهة',
        my_duels: '⚔️ مبارزاتي',
        tab_pending: '🔥 الواردة',
        tab_outgoing: '📤 المرسلة',
        tab_active: '⚔️ النشطة',
        tab_finished: '🏁 المنتهية',
        challenge_btn: '➕ تحدي لاعب من التصنيف',
        start_duel: '⚽ ابدأ المبارزة',
        duels_list: '📋 قائمة المبارزات',
        loading: 'جارٍ التحميل...'
    },
    ru: {
        menu: '🏠 Меню',
        home: '🏠 На главную',
        wardrobe: 'Гардероб',
        rating: 'Рейтинг',
        bonus: 'Бонус',
        guide: 'Гайд',
        chat: 'Чат',
        settings_title: '⚙️ Настройки',
        sound_label: 'Звук трибун и ударов',
        volume_label: 'Громкость звука',
        graphics_label: 'Высокая графика',
        lang_label: 'Язык интерфейса',
        my_duels: '⚔️ МОИ ДУЭЛИ',
        tab_pending: '🔥 Принять',
        tab_outgoing: '📤 Мои запросы',
        tab_active: '⚔️ Активные',
        tab_finished: '🏁 Завершенные',
        challenge_btn: '➕ Вызвать игрока из рейтинга',
        start_duel: '⚽ НАЧАТЬ ДУЭЛЬ',
        duels_list: '📋 К списку дуэлей',
        loading: 'Загрузка...'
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
}
