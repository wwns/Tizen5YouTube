import { PIVOT, ShelfRenderer, TileRenderer, isPolish, onSurface } from '../../framework/index.js';

const queued = () => (window.queuedVideos && window.queuedVideos.videos) || [];

const openAt = (rows) =>
    Math.max(rows.findIndex((v) => v.tileRenderer?.contentId === window.queuedVideos.lastVideoId), 0);

onSurface('queue shelf', [PIVOT], (rows) => {
    if (!queued().length) return;

    const pl = isPolish();
    const videos = [TileRenderer(pl ? 'Wyczyść kolejkę' : 'Clear Queue', { customAction: { action: 'CLEAR_QUEUE' } })]
        .concat(queued());

    rows.unshift(ShelfRenderer(pl ? 'Kolejka filmów' : 'Queued Videos', videos, openAt(videos)));
});
