import { buttonItem, overlayPanelItemListRenderer, showModal } from '../../framework/index.js';

const EXIT_MODAL_ID = 'tube-exit-confirm';
const EXIT_CONFIRMED_ACTION = 'EXIT_APP_CONFIRMED';

const COPY = {
    pl: {
        title: 'Wyjść z Tizen5YouTube?',
        subtitle: 'Aplikacja zostanie całkowicie zamknięta i nie będzie działać w tle.',
        cancel: 'Anuluj',
        exit: 'Wyjdź z aplikacji'
    },
    en: {
        title: 'Exit Tizen5YouTube?',
        subtitle: 'The app will be closed completely and will not run in the background.',
        cancel: 'Cancel',
        exit: 'Exit app'
    }
};

const prefLanguage = () => {
    try {
        const match = /(?:^|;\s*)PREF=[^;]*\bhl=([a-zA-Z-]+)/.exec(document.cookie || '');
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

const copyFor = (lang) => (lang && lang.indexOf('pl') === 0 ? COPY.pl : COPY.en);

const showExitConfirmation = () => {
    const text = copyFor(detectLanguage());

    const cancelItem = buttonItem(
        { title: text.cancel },
        {},
        [{ signalAction: { signal: 'POPUP_BACK' } }]
    );

    const exitItem = buttonItem(
        { title: text.exit },
        {},
        [{ customAction: { action: EXIT_CONFIRMED_ACTION } }]
    );

    showModal(
        { title: text.title, subtitle: text.subtitle },
        overlayPanelItemListRenderer([cancelItem, exitItem], 0),
        EXIT_MODAL_ID
    );
};

const terminateApp = (fallback) => {
    if (typeof fetch !== 'function') {
        if (fallback) fallback();
        return;
    }

    fetch('/__tube/exit', { method: 'POST' })
        .then((response) => (response.ok ? response.json().catch(() => ({ ok: false })) : { ok: false }))
        .then((result) => {
            if (!result || !result.ok) {
                if (fallback) fallback();
            }
        })
        .catch(() => {
            if (fallback) fallback();
        });
};

export { EXIT_CONFIRMED_ACTION, EXIT_MODAL_ID, copyFor, detectLanguage, showExitConfirmation, terminateApp };
