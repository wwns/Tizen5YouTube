import { MenuNavigationItemRenderer, MenuServiceItemRenderer, isPolish } from '../../framework/index.js';

const WATCH_LATER = 'WL';

const watchLaterRow = (data) => {
    const saved = data.watchEndpointData.playlistId === WATCH_LATER;
    const pl = isPolish();
    const label = saved
        ? (pl ? 'Usuń z „Do obejrzenia”' : 'Remove from Watch Later')
        : (pl ? 'Zapisz do „Do obejrzenia”' : 'Save to Watch Later');

    return MenuServiceItemRenderer(label, {
        clickTrackingParams: null,
        commandMetadata: {
            webCommandMetadata: { sendPost: true, apiUrl: '/youtubei/v1/browse/edit_playlist' }
        },
        playlistEditEndpoint: {
            playlistId: WATCH_LATER,
            actions: [saved
                ? { removedVideoId: data.videoId, action: 'ACTION_REMOVE_VIDEO_BY_VIDEO_ID' }
                : { addedVideoId: data.videoId, action: 'ACTION_ADD_VIDEO' }]
        }
    });
};

// The queue draws its own shelf from these, so the whole tile travels rather than an id.
const queueRow = (data) => MenuServiceItemRenderer(isPolish() ? 'Dodaj do kolejki' : 'Add to Queue', {
    clickTrackingParams: null,
    playlistEditEndpoint: {
        customAction: { action: 'ADD_TO_QUEUE', parameters: data.item }
    }
});

const longPressData = (data) => {
    const pl = isPolish();
    return {
        clickTrackingParams: null,
        showMenuCommand: {
            contentId: data.videoId,
            thumbnail: { thumbnails: data.thumbnails },
            title: { simpleText: data.title },
            subtitle: { simpleText: data.subtitle },
            menu: {
                menuRenderer: {
                    items: [
                        MenuNavigationItemRenderer(pl ? 'Odtwórz' : 'Play', {
                            clickTrackingParams: null,
                            watchEndpoint: data.watchEndpointData
                        }),
                        watchLaterRow(data),
                        MenuNavigationItemRenderer(pl ? 'Zapisz na playliście' : 'Save to Playlist', {
                            clickTrackingParams: null,
                            addToPlaylistEndpoint: { videoId: data.videoId }
                        }),
                        queueRow(data)
                    ],
                    trackingParams: null,
                    accessibility: { accessibilityData: { label: pl ? 'Opcje filmu' : 'Video options' } }
                }
            }
        }
    };
};

export { longPressData };
