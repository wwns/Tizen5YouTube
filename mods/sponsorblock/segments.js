import { isPolish } from '../../framework/index.js';

export const SEGMENTS = {
  sponsor: {
    color: '#00d400',
    opacity: '0.7',
    name: 'sponsored segment',
    pl: 'fragment sponsorowany'
  },
  intro: {
    color: '#00ffff',
    opacity: '0.7',
    name: 'intro',
    pl: 'wstęp'
  },
  outro: {
    color: '#0202ed',
    opacity: '0.7',
    name: 'outro',
    pl: 'zakończenie'
  },
  interaction: {
    color: '#cc00ff',
    opacity: '0.7',
    name: 'interaction reminder',
    pl: 'prośbę o subskrypcję'
  },
  selfpromo: {
    color: '#ffff00',
    opacity: '0.7',
    name: 'self-promotion',
    pl: 'autopromocję'
  },
  preview: {
    color: '#008fd6',
    opacity: '0.7',
    name: 'recap or preview',
    pl: 'skrót lub zapowiedź'
  },
  filler: {
    color: '#7300FF',
    opacity: '0.9',
    name: 'tangents',
    pl: 'dygresję'
  },
  music_offtopic: {
    color: '#ff9900',
    opacity: '0.7',
    name: 'non-music part',
    pl: 'fragment niemuzyczny'
  },
  exclusive_access: {
    color: '#008a5c',
    opacity: '0.7',
    name: 'exclusive access plug',
    pl: 'wzmiankę o płatnym dostępie'
  },
  poi_highlight: {
    color: '#9b044c',
    opacity: '0.7',
    name: 'highlight',
    pl: 'najważniejszy moment'
  }
};

export const nameOf = (segment) => {
  const entry = SEGMENTS[segment.category];
  if (!entry) return segment.category;
  return isPolish() ? entry.pl : entry.name;
};
