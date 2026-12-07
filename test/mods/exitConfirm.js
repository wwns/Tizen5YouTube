import assert from 'assert';

global.window = { localStorage: { 'tube.settings': '{}' } };
global.document = { documentElement: { lang: '' }, cookie: '' };
Object.defineProperty(global, 'navigator', { value: { language: 'en-US' }, configurable: true });

const {
    EXIT_CONFIRMED_ACTION,
    copyFor,
    detectLanguage,
    terminateApp
} = await import('../../mods/shell/exitConfirm.js');

const results = [];

const check = async (name, run) => {
    try {
        await run();
        results.push(true);
        console.log(`PASS  ${name}`);
    } catch (failure) {
        results.push(false);
        console.log(`FAIL  ${name}\n      ${String(failure.message).split('\n').slice(0, 5).join('\n      ')}`);
    }
};

await check('Polish copy is selected for pl and pl-PL', () => {
    assert.strictEqual(copyFor('pl').title, 'Wyjść z Tizen5YouTube?');
    assert.strictEqual(copyFor('pl-PL').exit, 'Wyjdź z aplikacji');
});

await check('English copy is selected for non-Polish locales', () => {
    assert.strictEqual(copyFor('en').title, 'Exit Tizen5YouTube?');
    assert.strictEqual(copyFor('de-DE').cancel, 'Cancel');
});

await check('detectLanguage prioritizes ytcfg, then html lang, PREF cookie, navigator', () => {
    global.navigator.language = 'en-US';
    assert.strictEqual(detectLanguage(), 'en-us');

    global.document.cookie = 'PREF=tz=Europe.Warsaw&hl=pl';
    assert.strictEqual(detectLanguage(), 'pl');

    global.document.documentElement.lang = 'en-GB';
    assert.strictEqual(detectLanguage(), 'en-gb');

    global.window.ytcfg = { get: (key) => (key === 'HL' ? 'pl' : null) };
    assert.strictEqual(detectLanguage(), 'pl');
});

await check('terminateApp posts to /__tube/exit and skips fallback on ok', async () => {
    const state = { called: null, fallbackCalled: false };
    global.fetch = async (url, options) => {
        state.called = { url, method: options.method };
        return { ok: true, json: async () => ({ ok: true, killed: 2 }) };
    };

    terminateApp(() => { state.fallbackCalled = true; });
    await new Promise((r) => setTimeout(r, 10));

    assert.deepStrictEqual(state.called, { url: '/__tube/exit', method: 'POST' });
    assert.strictEqual(state.fallbackCalled, false);
});

await check('terminateApp uses fallback when /__tube/exit fails', async () => {
    const state = { fallbackCalled: false };
    global.fetch = async () => ({ ok: false });

    terminateApp(() => { state.fallbackCalled = true; });
    await new Promise((r) => setTimeout(r, 10));

    assert.strictEqual(state.fallbackCalled, true);
    assert.strictEqual(EXIT_CONFIRMED_ACTION, 'EXIT_APP_CONFIRMED');
});

const failed = results.filter((ok) => !ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
