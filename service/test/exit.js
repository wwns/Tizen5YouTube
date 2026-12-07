'use strict';

const assert = require('assert');

const killed = [];

const state = { failKill: false };

global.tizen = {
    application: {
        getAppsContext: (onSuccess) => onSuccess([
            { id: 'ctx-main', appId: 'Tizen5Yt50.Tizen5YouTube' },
            { id: 'ctx-cobalt', appId: 'com.samsung.tv.cobalt-yt' },
            { id: 'ctx-other', appId: 'other.App' }
        ]),
        kill: (id, onSuccess, onError) => {
            killed.push(id);
            if (state.failKill) return onError(new Error('SecurityError'));
            return onSuccess();
        }
    }
};

require.cache[require.resolve('../lib/cobaltConfig.js')] = {
    exports: {
        CONTAINER: 'com.samsung.tv.cobalt-yt',
        appId: () => 'Tizen5Yt50.Tizen5YouTube',
        configuredContent: () => null,
        container: () => 'com.samsung.tv.cobalt-yt'
    }
};

const { exitApp } = require('../lib/cobalt.js');

exitApp((error, result) => {
    assert.ifError(error);
    assert.strictEqual(result.killed, 2);
    assert.strictEqual(result.containerKilled, true);
    assert.deepStrictEqual(killed, ['ctx-cobalt', 'ctx-main']);
    console.log('PASS  exitApp kills Cobalt container first, then main app, without touching other apps');

    killed.length = 0;
    state.failKill = true;

    exitApp((failError, failResult) => {
        assert.ifError(failError);
        assert.strictEqual(failResult.killed, 0);
        assert.strictEqual(failResult.containerKilled, false);
        assert.deepStrictEqual(killed, ['ctx-cobalt']);
        console.log('PASS  exitApp reports killed=0 and leaves service alive when container kill fails');
        process.exit(0);
    });
});
