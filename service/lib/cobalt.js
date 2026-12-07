'use strict';

const postmortem = require('./postmortem.js');
const { CONTAINER, appId, configuredContent, container } = require('./cobaltConfig.js');
const { STOCK, discover, locate, stageOrFail } = require('./cobaltContent.js');
const { writeBootScreen } = require('./bootScreen.js');
const evergreen = require('./evergreen.js');
const { guarded, restart } = require('./cobaltLaunch.js');

const LOOKUP_QUIET = 5000;

const note = (what, detail) => postmortem.note('cobalt', `${what}: ${postmortem.describe(detail)}`);

const state = { prepared: null, preparing: false, settled: false, failed: null, waiting: [] };
const proxied = { context: null, at: 0, lookedAt: 0 };

const served = () => {
    const now = Date.now();
    proxied.at = now;

    if (typeof tizen === 'undefined' || now - proxied.lookedAt < LOOKUP_QUIET) return;
    proxied.lookedAt = now;

    try {
        tizen.application.getAppsContext((contexts) => {
            const up = contexts.find((context) => context.appId === CONTAINER);
            if (up) proxied.context = up.id;
        }, () => {});
    } catch (e) {
        note('served', e);
    }
};

// A slot another app also claims is only a fault when nothing of ours has arrived.
const contact = () => ({ at: proxied.at, context: proxied.context });

const refreshBootScreen = () => {
    const content = configuredContent();
    if (!content) return;

    guarded(() => writeBootScreen(content), (error) => note('boot screen', error));
};

// Only the platform wakes us (boot, standby, reclaim, install); an icon press never does.
const wake = () => {
    if (!container()) return;

    note('woken', 'the platform started the service; nothing is launched');

    // Rewritten so a set DHCP moved sends the next open to its new address.
    refreshBootScreen();
};

const LAUNCH_AFTER_KILL = 1200;

// Kill Cobalt containers before our own context, tracking actual successes separately from failures.
const killContexts = (action, contexts, onDone) => {
    if (!contexts.length) return onDone({ killed: 0, failed: 0, containerKilled: false });

    const stats = { remaining: contexts.length, killed: 0, failed: 0, containerKilled: false };

    const settle = (context, ok, err) => {
        if (ok) {
            stats.killed += 1;
            if (context.appId === CONTAINER) stats.containerKilled = true;
        } else {
            stats.failed += 1;
            if (err) note(action, `kill failed for ${context.appId} (${context.id}): ${postmortem.describe(err)}`);
        }
        stats.remaining -= 1;
        if (stats.remaining <= 0) onDone({ killed: stats.killed, failed: stats.failed, containerKilled: stats.containerKilled });
    };

    return contexts.forEach((context) => {
        note(action, `killing ${context.appId} (${context.id})`);
        guarded(
            () => tizen.application.kill(context.id, () => settle(context, true), (e) => settle(context, false, e)),
            (e) => settle(context, false, e)
        );
    });
};

// The container's context holds the running bundle, so it is killed as well as ours.
const killRunning = (action, afterKill, done) => {
    if (typeof tizen === 'undefined') return done(new Error('not on a television'));

    const me = appId();
    if (!me) return done(new Error('no appId in the manifest'));

    return tizen.application.getAppsContext((contexts) => {
        const containers = contexts.filter((context) => context.appId === CONTAINER);
        const own = contexts.filter((context) => context.appId === me);

        if (!containers.length && !own.length) return afterKill(me, 0, { killed: 0, failed: 0, containerKilled: false });

        return killContexts(action, containers, (first) => {
            if (containers.length && !first.containerKilled) {
                return afterKill(me, first.killed, first);
            }

            return killContexts(action, own, (second) => {
                const summary = {
                    killed: first.killed + second.killed,
                    failed: first.failed + second.failed,
                    containerKilled: first.containerKilled
                };
                return afterKill(me, summary.killed, summary);
            });
        });
    }, (error) => done(new Error(`could not list contexts: ${error.message}`)));
};

const relaunch = (done) => killRunning('relaunch', (me, killed) => {
    const start = () => {
        note('relaunch', `starting ${me}`);
        const refusedStart = (error) => done(new Error(`launch refused: ${error.message}`));
        guarded(() => tizen.application.launch(me, () => done(null, { killed }), refusedStart),
            refusedStart);
    };

    if (!killed) return start();
    return setTimeout(start, LAUNCH_AFTER_KILL);
}, done);

const exitApp = (done) => killRunning('exit', (_, __, summary) => done(null, summary), done);

const prepare = (done) => {
    const finish = (error, result) => {
        state.preparing = false;
        state.settled = true;

        if (error) {
            note('failed', error);
            state.failed = postmortem.describe(error).split('\n')[0];
        } else {
            state.prepared = result;
        }

        const waiting = state.waiting;
        state.waiting = [];
        return waiting.forEach((waiter) => waiter(error, result));
    };

    if (done) state.waiting = state.waiting.concat([done]);

    if (state.settled && !state.failed) return done ? done(null, state.prepared) : undefined;

    // Answering while the work is still running would report an empty result as a real one.
    if (state.preparing) return undefined;

    state.preparing = true;

    // On a set the service cannot be reached from, this one line is the whole diagnosis.
    const from = locate();

    note(from ? 'present' : 'absent', from
        ? `Cobalt's content is at ${from}${from === STOCK ? '' : `, found by searching: ${discover()}`}`
        : `nothing at ${STOCK} — ${discover()}`);

    const content = configuredContent();
    if (!content) return finish(null, null);

    if (!from) return finish(null, null);

    const staged = stageOrFail(content, from);
    if (staged.error) return finish(staged.error);

    guarded(() => writeBootScreen(content), (error) => note('boot screen', error));
    guarded(() => evergreen.bootstrap(content, from), (error) => note('evergreen', error));

    return finish(null, { content });
};

const status = () => ({
    prepared: !!state.prepared,
    failed: state.failed
});

module.exports = {
    prepare, wake, served, status, restart, relaunch, exitApp, container, appId, contact,
    heardOffer: evergreen.heardOffer
};
