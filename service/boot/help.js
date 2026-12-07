import { journal, diag, help } from './config.js';
import { held } from './state.js';
import { say } from './screen.js';

// The page comes first because it names what failed and what to do; the log is its raw material.
export const sayHelp = () => {
    if (held.helped) return;
    held.helped = true;

    say('tube', `open ${diag} on a phone or computer: it says what failed and what to do`, 'note');
    say('tube', `the whole log is at ${journal}`, 'note');

    const targets = [help && help.discord, help && help.repo].filter(Boolean);
    if (targets.length) say('tube', `report what it says at ${targets.join(' or ')}`, 'note');
};
