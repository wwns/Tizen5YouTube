import { configRead, isPolish } from '../../framework/index.js';
import { SPEEDS } from '../scroller/index.js';

const ART = 'https://www.gstatic.com/ytlr/img/';

const BLOCKING = ART + 'restricted_mode.png';
const MONEY = ART + 'purchases_and_memberships.png';
const SKIPPING = ART + 'autoplay.png';
const WATCHED = ART + 'clear_watch_history.png';
const LOOKING = ART + 'clear_search_history.png';
const SCREEN = ART + 'living_room_pre_app_user_setting.png';
const CONTROLS = ART + 'linked_devices.png';
const SPEECH = ART + 'language.png';
const PRIVACY = ART + 'privacy_and_terms.png';
const RESTART = ART + 'reset_app.png';
const MESSAGE = ART + 'send_feedback.png';

const Switch = (key, title, summary, image, on = true, note) =>
  ({ kind: 'switch', key, title, summary, image, on, note });

const Choice = (key, title, summary, image, options, prefix, note) =>
  ({ kind: 'choice', key, title, summary, image, options, prefix: prefix || title, note });

const Set_ = (key, title, summary, image, options, invert = false) =>
  ({ kind: 'set', key, title, summary, image, options, invert });

const Flags = (id, title, summary, image, options) =>
  ({ kind: 'flags', id, title, summary, image, options });

const INCREMENTS = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]
  .map((step) => ({ label: `${step}×`, value: step }));

const PERCENTAGES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
  .map((percent) => ({ label: `${percent}%`, value: percent }));

const CODECS = (pl) => [
  { label: pl ? 'Dowolny' : 'Any', value: 'any' },
  { label: 'VP9', value: 'vp9' },
  { label: 'AV1', value: 'av01' },
  { label: 'H.264', value: 'avc1' }
];

const QUALITIES = (pl) => ['highest', 'auto', '2160p', '1440p', '1080p', '720p', '480p', '360p', '240p', '144p']
  .map((quality) => ({
    label: quality === 'highest'
      ? (pl ? 'Najwyższa dostępna' : 'Highest available')
      : quality === 'auto'
        ? (pl ? 'Automatyczna' : 'Automatic')
        : quality,
    value: quality
  }));

const SEGMENTS = (pl) => [
  { label: pl ? 'Fragmenty sponsorowane' : 'Sponsors', key: 'enableSponsorBlockSponsor' },
  { label: pl ? 'Czołówki (intro)' : 'Intros', key: 'enableSponsorBlockIntro' },
  { label: pl ? 'Zakończenia (outro)' : 'Outros', key: 'enableSponsorBlockOutro' },
  { label: pl ? 'Prośby o subskrypcję' : 'Subscribe reminders', key: 'enableSponsorBlockInteraction' },
  { label: pl ? 'Autopromocja' : 'Self-promotion', key: 'enableSponsorBlockSelfPromo' },
  { label: pl ? 'Skróty i zapowiedzi' : 'Recaps and previews', key: 'enableSponsorBlockPreview' },
  { label: pl ? 'Dygresje i żarty' : 'Tangents and jokes', key: 'enableSponsorBlockFiller' },
  { label: pl ? 'Fragmenty niemuzyczne' : 'Non-music parts', key: 'enableSponsorBlockMusicOfftopic' },
  { label: pl ? 'Wzmianki o płatnym dostępie' : 'Exclusive access plugs', key: 'enableSponsorBlockExclusiveAccess' },
  { label: pl ? 'Przejdź do najważniejszego momentu' : 'Jump to the highlight', key: 'enableSponsorBlockHighlight' }
];

const SIDEBAR = (pl) => [
  { label: pl ? 'Szukaj' : 'Search', value: 'SEARCH' },
  { label: pl ? 'Główna' : 'Home', value: 'WHAT_TO_WATCH' },
  { label: 'Shorts', value: 'YOUTUBE_SHORTS_FILL_24' },
  { label: pl ? 'Subskrypcje' : 'Subscriptions', value: 'SUBSCRIPTIONS' },
  { label: pl ? 'Biblioteka' : 'Library', value: 'TAB_LIBRARY' },
  { label: pl ? 'Sport' : 'Sports', value: 'TROPHY' },
  { label: pl ? 'Wiadomości' : 'News', value: 'NEWS' },
  { label: pl ? 'Muzyka' : 'Music', value: 'YOUTUBE_MUSIC' },
  { label: pl ? 'Podcasty' : 'Podcasts', value: 'BROADCAST' },
  { label: pl ? 'Filmy i seriale' : 'Movies & TV', value: 'CLAPPERBOARD' },
  { label: pl ? 'Na żywo' : 'Live', value: 'LIVE' },
  { label: pl ? 'Gry' : 'Gaming', value: 'GAMING' },
  { label: pl ? 'Więcej' : 'More', value: 'TAB_MORE' }
];

const PAGES = (pl) => [
  { label: pl ? 'Główna' : 'Home', value: 'home' },
  { label: pl ? 'Wyniki wyszukiwania' : 'Search results', value: 'search' },
  { label: pl ? 'Subskrypcje' : 'Subscriptions', value: 'subscriptions' },
  { label: pl ? 'Biblioteka' : 'Library', value: 'library' },
  { label: pl ? 'Muzyka' : 'Music', value: 'music' },
  { label: pl ? 'Gry' : 'Gaming', value: 'gaming' },
  { label: pl ? 'Więcej' : 'More', value: 'more' }
];

const SCROLL_SPEEDS = (pl) => [{ label: pl ? 'Domyślna' : 'Default', value: '' }].concat(Object.keys(SPEEDS)
  .sort((a, b) => Number(a) - Number(b))
  .map((value) => ({ label: `${value}\u00d7`, value })));

const START_PAGES = (pl) => [
  { label: pl ? 'Główna' : 'Home', value: '' },
  { label: pl ? 'Subskrypcje' : 'Subscriptions', value: 'FEsubscriptions' },
  { label: pl ? 'Biblioteka' : 'Library', value: 'FElibrary' },
  { label: pl ? 'Sport' : 'Sports', value: 'FEtopics_sports' },
  { label: pl ? 'Wiadomości' : 'News', value: 'FEtopics_news' },
  { label: pl ? 'Muzyka' : 'Music', value: 'FEtopics_music' },
  { label: pl ? 'Podcasty' : 'Podcasts', value: 'FEtopics_podcasts' },
  { label: pl ? 'Filmy i seriale' : 'Movies & TV', value: 'FEtopics_movies' },
  { label: pl ? 'Na żywo' : 'Live', value: 'FEtopics_live' },
  { label: pl ? 'Gry' : 'Gaming', value: 'FEtopics_gaming' },
  { label: pl ? 'Więcej' : 'More', value: 'FEtopics_more' }
];

const buildGroups = (pl) => {
  const t = (en, polish) => (pl ? polish : en);
  const segments = SEGMENTS(pl);

  return [
    {
      id: 'tube_adblock',
      title: t('Ad blocking', 'Blokowanie reklam'),
      items: [
        Switch('enableAdBlock', t('Enable', 'Włącz'),
          t('Adverts are dropped from every response before the player is told they exist',
            'Usuwa reklamy z odpowiedzi serwera, zanim odtwarzacz zdąży je uruchomić'),
          BLOCKING)
      ]
    },
    {
      id: 'tube_sponsorblock',
      title: 'SponsorBlock',
      items: [
        Switch('enableSponsorBlock', t('Enable', 'Włącz'),
          t('Skip the parts of a video the community has marked',
            'Automatycznie pomija fragmenty oznaczone przez społeczność SponsorBlock'),
          MONEY, true, 'SponsorBlock — github.com/ajayyy/SponsorBlock'),
        Flags('segments', t('Segments to skip', 'Segmenty do pomijania'),
          t('Skipped as soon as they start, with no prompt',
            'Pomijane automatycznie od razu po rozpoczęciu, bez pytania'),
          SKIPPING, segments),
        // The highlight is left out: it's a point, never auto-skipped, and already has its own "Skip to highlight" button.
        Set_('sponsorBlockManualSkips', t('Ask before skipping', 'Pytaj przed pominięciem'),
          t('These segments offer a button instead of skipping on their own',
            'Zamiast automatycznego pominięcia wyświetla przycisk na ekranie'),
          SKIPPING,
          segments.filter((segment) => segment.key !== 'enableSponsorBlockHighlight').map((segment) => ({
            label: segment.label,
            value: segment.key
              .replace('enableSponsorBlock', '')
              .replace('MusicOfftopic', 'music_offtopic')
              .replace('SelfPromo', 'selfpromo')
              .replace('ExclusiveAccess', 'exclusive_access')
              .toLowerCase()
          }))),
        Switch('enableSponsorBlockToasts', t('Skip notifications', 'Powiadomienia o pominięciu'),
          t('A message over the picture each time a segment is skipped',
            'Wyświetla krótki komunikat na ekranie po pominięciu segmentu'),
          MESSAGE)
      ]
    },
    {
      id: 'tube_dearrow',
      title: 'DeArrow',
      items: [
        Switch('enableDeArrow', t('Enable', 'Włącz'),
          t('Replace clickbait titles with ones submitted by the community',
            'Zastępuje clickbaitowe tytuły propozycjami społeczności'),
          LOOKING, true, 'DeArrow — github.com/ajayyy/DeArrow'),
        Switch('enableDeArrowThumbnails', t('Thumbnails', 'Miniatury'),
          t('Thumbnails are replaced too, which loads slower over a thin connection',
            'Zastępuje również miniatury (może wydłużyć ładowanie przy wolnym łączu)'),
          LOOKING)
      ]
    },
    {
      id: 'tube_return_dislike',
      title: 'Return YouTube Dislike',
      items: [
        Switch('enableReturnDislike', t('Enable', 'Włącz'),
          t('Show the real dislike count on the player\u2019s own dislike button',
            'Pokazuje liczbę łapek w dół przy przycisku oceny filmu'),
          LOOKING, true, 'Return YouTube Dislike — github.com/Anarios/return-youtube-dislike')
      ]
    },
    {
      id: 'tube_startup',
      title: t('Startup', 'Uruchamianie'),
      items: [
        Choice('startupPage', t('Page to open', 'Strona startowa'),
          t('Opened at launch, so the home feed is never drawn first',
            'Otwierana zaraz po starcie zamiast domyślnej strony głównej'),
          RESTART, START_PAGES(pl), t('Startup', 'Start')),
        Switch('enableWhoIsWatchingMenu', t('Ask who\u2019s watching', 'Pytaj, kto ogląda'),
          t('YouTube\u2019s account picker, shown before the feed',
            'Ekran wyboru konta wyświetlany przed załadowaniem filmów'),
          PRIVACY),
        Switch('permanentlyEnableWhoIsWatchingMenu', t('Ask every time', 'Pytaj przy każdym uruchomieniu'),
          t('Asked again even when the app was only in the background',
            'Pyta ponownie nawet po powrocie aplikacji z tła'),
          PRIVACY),
        Switch('enableWhosWatchingMenuOnAppExit', t('Ask on the way out', 'Pytaj przy wychodzeniu'),
          t('Asked again when the app closes; off puts the home button back',
            'Pokazuje ekran wyboru konta przy zamykaniu; wyłączenie przywraca wyjście do ekranu TV'),
          PRIVACY),
        Switch('enableExitConfirmation', t('Confirm before exiting', 'Potwierdzaj wyjście z aplikacji'),
          t('Ask before closing the app completely so it does not stay in the background',
            'Pyta przed zamknięciem aplikacji, aby nie została przypadkowo wyłączona'),
          PRIVACY)
      ]
    },
    {
      id: 'tube_feed',
      title: t('Feed', 'Lista filmów'),
      items: [
        Switch('enableShorts', 'Shorts',
          t('Off removes them from every shelf, including rows that mix them with ordinary videos',
            'Wyłączenie ukrywa Shorts ze wszystkich półek, także w rzędach mieszanych'),
          SCREEN),
        Switch('enableHqThumbnails', t('High-quality thumbnails', 'Miniatury wysokiej jakości'),
          t('Ask for the largest thumbnail rather than the one sized for a phone',
            'Pobiera większe miniatury zamiast wersji o niższej rozdzielczości'),
          LOOKING),
        Switch('enableHideWatchedVideos', t('Hide watched videos', 'Ukrywaj obejrzane filmy'),
          t('Drop videos you have already finished out of the shelves',
            'Usuwa z list filmy, które zostały już obejrzane'),
          WATCHED),
        Choice('hideWatchedVideosThreshold', t('Counts as watched at', 'Próg obejrzenia filmu'),
          t('How much of a video has to be behind you before it is hidden',
            'Ile procent filmu musisz obejrzeć, aby został uznany za obejrzany'),
          WATCHED, PERCENTAGES, t('Watched', 'Obejrzane')),
        Set_('hideWatchedVideosPages', t('Hide them on', 'Ukrywaj na stronach'),
          t('Left off a page, watched videos still show there',
            'Na niezaznaczonych stronach obejrzane filmy nadal będą widoczne'),
          WATCHED, PAGES(pl))
      ]
    },
    {
      id: 'tube_sidebar',
      title: t('Sidebar', 'Pasek boczny'),
      items: [
        Set_('disabledSidebarContents', t('Sections', 'Widoczne sekcje'),
          t('Unchecked entries are dropped from the guide',
            'Odznaczone pozycje zostaną ukryte w menu bocznym'),
          CONTROLS, SIDEBAR(pl), true)
      ]
    },
    {
      id: 'tube_navigation',
      title: t('Navigation', 'Nawigacja'),
      items: [
        Choice('scrollSpeed', t('Scroll speed', 'Prędkość przewijania'),
          t('How fast the feed moves while a direction is held',
            'Jak szybko przesuwa się lista podczas przytrzymania kierunku na pilocie'),
          CONTROLS, SCROLL_SPEEDS(pl)),
        Switch('enableRapidPress', t('Rapid press', 'Szybkie wciskanie klawiszy'),
          t('Presses made faster than the feed can move are kept rather than dropped',
            'Kolejkuje szybkie naciśnięcia pilota, zamiast je pomijać podczas animacji'),
          CONTROLS),
        Switch('enableSmoothNavigation', t('Smoother navigation', 'Płynniejsza nawigacja'),
          t('Skips work YouTube does while you move; tiles stop sliding one by one',
            'Wyłącza zbędne animacje przesuwu kafelków podczas szybkiego poruszania się po liście'),
          SCREEN)
      ]
    },
    {
      id: 'tube_playback',
      title: t('Playback', 'Odtwarzanie'),
      items: [
        Choice('preferredVideoQuality', t('Preferred quality', 'Preferowana jakość'),
          t('The most it will use; YouTube steps down when your connection cannot keep up, '
            + 'and the next best is used when the video lacks it',
            'Maksymalna jakość odtwarzania; przy słabszym łączu lub braku wariantu wybrana zostanie kolejna najlepsza'),
          SCREEN, QUALITIES(pl), t('Quality', 'Jakość')),
        Choice('videoPreferredCodec', t('Preferred codec', 'Preferowany kodek'),
          t('Some sets decode one codec in hardware and the rest in software',
            'Niektóre telewizory dekodują sprzętowo wybrany kodek, a pozostałe programowo'),
          SCREEN, CODECS(pl), t('Codec', 'Kodek')),
        Switch('rememberPlaybackSpeed', t('Remember playback speed', 'Zapamiętaj prędkość odtwarzania'),
          t('The speed you chose carries into the next video, which YouTube otherwise starts at normal',
            'Zachowuje wybraną prędkość także w kolejnych filmach zamiast resetować ją do normalnej'),
          SKIPPING),
        Choice('speedSettingsIncrement', t('Speed steps', 'Skok zmiany prędkości'),
          t('How far one press moves playback speed in the speed control',
            'O ile jedno naciśnięcie zmienia prędkość w oknie wyboru szybkości'),
          SKIPPING, INCREMENTS, t('Step', 'Krok'))
      ]
    },
    {
      id: 'tube_subtitles',
      title: t('Subtitles', 'Napisy'),
      items: [
        Switch('enableShowUserLanguage', t('Your own language', 'Własny język na górze'),
          t('Offer a subtitle track matching the interface language',
            'Proponuje ścieżkę napisów zgodną z językiem interfejsu'),
          SPEECH),
        Switch('enableShowOtherLanguages', t('Hidden tracks', 'Ukryte ścieżki napisów'),
          t('Show the tracks YouTube leaves out of the subtitle list',
            'Pokazuje dodatkowe języki napisów pomijane domyślnie przez YouTube'),
          SPEECH)
      ]
    },
    {
      id: 'tube_player',
      title: t('Player controls', 'Sterowanie odtwarzaczem'),
      items: [
        Switch('enablePreviousNextButtons', t('Previous and next', 'Poprzedni i następny'),
          t('Skip between videos in a playlist from the control row',
            'Przyciski przełączania między filmami na playliście w pasku odtwarzacza'),
          CONTROLS),
        Switch('enableMPButton', t('Mini player', 'Miniodtwarzacz'),
          t('Shrink the video and keep browsing',
            'Zmniejsza film do rogu ekranu i pozwala dalej przeglądać listy'),
          CONTROLS),
        Switch('enableSuperThanksButton', t('Super Thanks', 'Przycisk Superpodziękowania'),
          t('YouTube\u2019s button for paying the uploader',
            'Przycisk YouTube do wysyłania płatnych podziękowań twórcy'),
          MONEY),
        Switch('enableAIAskButton', t('Ask', 'Przycisk „Zapytaj” (AI)'),
          t('YouTube\u2019s button for asking a chatbot about the video',
            'Przycisk YouTube do zadawania pytań czatbotowi o film'),
          MESSAGE)
      ]
    },
    {
      id: 'tube_interruptions',
      title: t('Overlays and prompts', 'Nakładki i komunikaty'),
      items: [
        Switch('hideShoppingAction', t('Shopping action', 'Karta zakupowa (kod QR)'),
          t('The QR-code merchandise card laid over the picture partway through a video',
            'Wyskakująca karta z kodem QR do produktów wyświetlana podczas filmu'),
          MONEY, false),
        Switch('enableHideEndScreenCards', t('End screen cards', 'Ukryj karty końcowe'),
          t('The tiles the uploader lays over the last seconds of a video',
            'Kafelki z polecanymi filmami nakładane na ostatnie sekundy odtwarzania'),
          SCREEN, false),
        Switch('enablePaidPromotionOverlay', t('Paid promotion notice', 'Informacja o płatnej promocji'),
          t('YouTube\u2019s "Includes paid promotion" badge',
            'Baner „Zawiera płatną promocję” wyświetlany na początku filmu'),
          MONEY),
        Switch('enableUpNextCard', t('Up next card', 'Karta „Następny film”'),
          t('Off stops the next video playing too \u2014 the card is the only warning it is coming',
            'Wyłączenie zatrzymuje automatyczne odtwarzanie kolejnego filmu i ukrywa zapowiedź'),
          SKIPPING),
        Switch('enableYouThereRenderer', t('Are you still watching?', 'Pytanie „Czy nadal oglądasz?”'),
          t('The prompt that stops playback after a long run',
            'Komunikat wstrzymujący odtwarzanie po długim czasie bez aktywności'),
          PRIVACY),
        Switch('enableSigninReminder', t('Sign-in reminder', 'Przypomnienie o logowaniu'),
          t('The prompt shown to a signed-out viewer',
            'Komunikat zachęcający do zalogowania u niezalogowanego użytkownika'),
          PRIVACY)
      ]
    }
  ];
};

const GROUPS = buildGroups(false);
const groupsFor = (lang) => buildGroups(isPolish(lang));

function at(path, lang) {
  const group = groupsFor(lang)[path[0]];
  if (!group) return null;
  return path.length > 1 ? group.items[path[1]] : group;
}

function isChosen(item, value) {
  const stored = configRead(item.key) || [];
  const listed = stored.indexOf(value) !== -1;
  return item.invert ? !listed : listed;
}

function chosenLabel(item) {
  const current = configRead(item.key);
  const match = item.options.find((option) => option.value === current);
  return match ? match.label : item.options[0].label;
}

function listOf(labels, total, lang) {
  const pl = isPolish(lang);
  if (labels.length === 0) return pl ? 'Brak' : 'None';
  if (labels.length === total) return pl ? 'Wszystkie' : 'All';
  if (labels.length <= 2) return labels.join(pl ? ' i ' : ' and ');
  return pl
    ? `${labels.slice(0, 2).join(', ')} i jeszcze ${labels.length - 2}`
    : `${labels.slice(0, 2).join(', ')} and ${labels.length - 2} more`;
}

function chosenSummary(item, lang) {
  if (item.kind === 'flags') {
    const chosen = item.options.filter((option) => configRead(option.key));
    return listOf(chosen.map((option) => option.label), item.options.length, lang);
  }

  const chosen = item.options.filter((option) => isChosen(item, option.value));
  return listOf(chosen.map((option) => option.label), item.options.length, lang);
}

export { GROUPS, groupsFor, at, isChosen, chosenLabel, chosenSummary };
