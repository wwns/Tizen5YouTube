const prefLanguage = () => {
    try {
        const match = typeof document !== 'undefined'
            && /(?:^|;\s*)PREF=[^;]*\bhl=([a-zA-Z-]+)/.exec(document.cookie || '');
        return match ? match[1] : '';
    } catch (e) {
        return '';
    }
};

const detectLanguage = () => {
    const ytcfg = typeof window !== 'undefined' ? /** @type {any} */ (window).ytcfg : null;
    const ytcfgLang = ytcfg && typeof ytcfg.get === 'function' && ytcfg.get('HL');

    const docLang = typeof document !== 'undefined'
        && document.documentElement
        && document.documentElement.lang;

    const navLang = typeof navigator !== 'undefined' && navigator.language;

    return String(ytcfgLang || docLang || prefLanguage() || navLang || 'en').toLowerCase();
};

const isPolish = (lang) => String(lang === undefined ? detectLanguage() : lang).toLowerCase().indexOf('pl') === 0;

export { detectLanguage, isPolish };
