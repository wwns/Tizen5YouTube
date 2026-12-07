import { buttonItem, detectLanguage, isPolish, overlayPanelItemListRenderer, resolve, showModal } from '../../framework/index.js';

const EXIT_MODAL_ID = 'tube-exit-confirm';
const EXIT_CONFIRMED_ACTION = 'EXIT_APP_CONFIRMED';
const EXIT_TIMEOUT_MS = 1500;
const DISMISS_WAIT_MS = 150;
const CLOSE_DELAY_MS = 250;

const modalState = { open: false, exiting: false, dismissedAt: 0, closeTimer: null };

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

const copyFor = (lang) => (isPolish(lang) ? COPY.pl : COPY.en);

const hasExitModalInDom = () => {
    try {
        if (typeof document === 'undefined' || typeof document.querySelectorAll !== 'function') return false;
        const popups = document.querySelectorAll('ytlr-popup-container, ytlr-overlay-section-renderer');
        return Array.from(popups).some((node) => {
            const text = String(node.textContent || '');
            return text.indexOf(COPY.pl.title) !== -1 || text.indexOf(COPY.en.title) !== -1;
        });
    } catch (e) {
        return false;
    }
};

const dismissPopupBack = () => {
    try {
        resolve({ signalAction: { signal: 'POPUP_BACK' } });
    } catch (e) {
    }
};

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
        [
            { signalAction: { signal: 'POPUP_BACK' } },
            { customAction: { action: EXIT_CONFIRMED_ACTION } }
        ]
    );

    modalState.open = true;
    modalState.exiting = false;
    modalState.dismissedAt = 0;

    showModal(
        { title: text.title, subtitle: text.subtitle },
        overlayPanelItemListRenderer([cancelItem, exitItem], 0),
        EXIT_MODAL_ID
    );
};

const closeWindow = () => {
    modalState.closeTimer = null;
    try {
        if (typeof document !== 'undefined' && document.hidden) return;
        if (typeof window !== 'undefined' && typeof window.close === 'function') window.close();
    } catch (e) {
    }
};

const runFallback = (fallback) => {
    const trigger = () => {
        if (fallback) {
            try {
                fallback();
            } catch (e) {
            }
        }

        if (modalState.closeTimer) clearTimeout(modalState.closeTimer);
        modalState.closeTimer = setTimeout(closeWindow, CLOSE_DELAY_MS);
    };

    const elapsed = modalState.dismissedAt ? Date.now() - modalState.dismissedAt : DISMISS_WAIT_MS;
    const remaining = DISMISS_WAIT_MS - elapsed;
    if (remaining > 0) {
        setTimeout(trigger, remaining);
        return;
    }

    trigger();
};

const postExit = () => Promise.race([
    fetch('/__tube/exit', { method: 'POST' })
        .then((response) => (response.ok ? response.json().catch(() => ({ ok: false })) : { ok: false })),
    new Promise((done) => setTimeout(() => done({ ok: false, timedOut: true }), EXIT_TIMEOUT_MS))
]);

const terminateApp = (fallback) => {
    modalState.exiting = true;
    if (modalState.open) {
        modalState.open = false;
        modalState.dismissedAt = Date.now();
    }

    if (typeof fetch !== 'function') {
        runFallback(fallback);
        return;
    }

    postExit()
        .then((result) => {
            if (!result || !result.ok || !(result.killed > 0)) {
                runFallback(fallback);
            }
        })
        .catch(() => {
            runFallback(fallback);
        });
};

if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (modalState.closeTimer) {
                clearTimeout(modalState.closeTimer);
                modalState.closeTimer = null;
            }
            return;
        }

        if (modalState.exiting) {
            modalState.exiting = false;
            if (hasExitModalInDom()) dismissPopupBack();
        }
    });
}

export { EXIT_CONFIRMED_ACTION, EXIT_MODAL_ID, copyFor, detectLanguage, showExitConfirmation, terminateApp };
