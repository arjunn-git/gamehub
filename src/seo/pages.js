import { GAMES, PLATFORMS } from '../data/games.js';
import { LANDING_CONFIGS } from '../data/landingPages.js';

export const SITE_URL = 'https://arjunn-git.github.io/gamehub/';

const pages = {
  '/': {
    title: 'Free 3D Browser Games and Multiplayer',
    heading: 'Enter your next universe',
    description: 'Play free 3D browser games, invite a friend to a live match, or find official PC and console releases on GameHub.',
  },
  '/games': {
    title: 'Game Catalogue',
    heading: 'All titles',
    description: 'Browse the GameHub catalogue for 3D browser games, multiplayer, racing, puzzles, and official PC and console releases.',
  },
  '/multiplayer': {
    title: 'Pulse Grid Multiplayer',
    description: 'Create a room and invite a friend to a free, live Pulse Grid strategy duel in your browser.',
  },
  '/pc-downloads': {
    title: 'Official PC Game Downloads',
    description: 'Browse PC games with official store links, supported operating systems, and system requirements.',
  },
  '/cloud-gaming': {
    title: 'Cloud Gaming',
    description: 'Find the official Xbox Cloud Gaming launch link for Fortnite and its account and regional requirements.',
  },
  ...Object.fromEntries(Object.entries(LANDING_CONFIGS).map(([slug, page]) => [`/${slug}`, page])),
};

const privatePages = {
  '/login': 'Sign in',
  '/register': 'Create an account',
  '/reset-password': 'Reset your password',
  '/library': 'My library',
  '/profile': 'My profile',
};

const available = GAMES.filter((game) => game.status === 'available');
const routes = new Map([
  ...Object.entries(pages),
  ...Object.entries(privatePages).map(([path, title]) => [path, { title, description: `${title} on GameHub.`, noindex: true }]),
  ...GAMES.map((game) => [`/games/${game.id}`, {
    title: game.shortTitle,
    description: game.description,
    image: game.media?.banner,
    game,
    noindex: game.status !== 'available',
  }]),
  ...available.filter((game) => game.browserLaunchUrl).map((game) => [`/play/${game.id}`, {
    title: `Play ${game.shortTitle}`,
    description: game.tagline,
    image: game.media?.banner,
    game,
    noindex: true,
  }]),
]);

export const staticRoutes = [...routes.keys()];

function canonicalUrl(path) {
  const relative = path.replace(/^\/+|\/+$/g, '');
  return new URL(relative ? `${relative}/` : '', SITE_URL).href;
}

function imageUrl(image = 'images/games/aether-drift-micro.webp') {
  return new URL(image.startsWith('/images/') ? image.slice(1) : image, SITE_URL).href;
}

export function getPageMetadata(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const found = routes.get(path);
  const page = found ?? { title: 'Page not found', description: 'Explore the GameHub catalogue.', noindex: true };
  const canonical = canonicalUrl(found ? path : '/');
  const image = imageUrl(page.image);
  const structuredData = [];
  if (path === '/') {
    structuredData.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'GameHub', url: SITE_URL });
  } else if (!page.noindex) {
    const crumbs = [{ name: 'GameHub', item: SITE_URL }];
    if (page.game) crumbs.push({ name: 'Games', item: canonicalUrl('/games') });
    crumbs.push({ name: page.title, item: canonical });
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })),
    });
    if (page.game) {
      const game = page.game;
      structuredData.push({
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: game.shortTitle,
        url: canonical,
        image,
        description: game.description,
        genre: game.genre,
        gamePlatform: game.platforms.map((platform) => platform === 'browser'
          ? 'Web browser'
          : PLATFORMS.find(({ id }) => id === platform)?.label ?? platform),
        author: { '@type': 'Organization', name: game.developer },
      });
    }
  }
  return { ...page, canonical, image, structuredData, fullTitle: `${page.title} | GameHub`, heading: page.heading ?? page.title };
}

export function catalogueLinks(path) {
  const category = LANDING_CONFIGS[path.slice(1)];
  let games = [];
  if (category) games = available.filter(category.filter);
  else if (path === '/games') games = available;
  else if (path === '/pc-downloads') games = available.filter((game) => game.downloadInfo);
  return games.map((game) => ({ title: game.shortTitle, path: `/games/${game.id}` }));
}

export function metaTags(page) {
  return [
    ['name', 'description', page.description],
    ['name', 'robots', page.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'],
    ['property', 'og:site_name', 'GameHub'],
    ['property', 'og:type', 'website'],
    ['property', 'og:url', page.canonical],
    ['property', 'og:title', page.fullTitle],
    ['property', 'og:description', page.description],
    ['property', 'og:image', page.image],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', page.fullTitle],
    ['name', 'twitter:description', page.description],
    ['name', 'twitter:image', page.image],
  ];
}
