'use strict';

const assert = require('assert');

const killed = [];

global.tizen = {
    application: {
        getAppsContext: (onSuccess) => onSuccess([
            { id: 'ctx-cobalt', appId: 'com.samsung.tv.cobalt-yt' },
            { id: 'ctx-main', appId: 'Tizen5Yt50.Tizen5YouTube' },
            { id: 'ctx-other', appId: 'other.App' }
        ]),
        kill: (id, onSuccess) => {
            killed.push(id);
            onSuccess();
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
    assert.deepStrictEqual(killed, ['ctx-cobalt', 'ctx-main']);
    console.log('PASS  exitApp kills Cobalt container and main app without touching other apps');
    process.exit(0);
});
