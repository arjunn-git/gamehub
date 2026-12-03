/**
 * GAMEHUB Structured Image Library & Audit System
 *
 * Tracks authentic game artwork, resolution metadata, copyright owners,
 * usage permissions, and gameplay verification status.
 * Native 4K (3840x2160) is only claimed when verified; never upscaled.
 */

export const IMAGE_LIBRARY = [
  {
    id: 'warframe',
    title: 'WARFRAME',
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/library_600x900_2x.jpg',
    heroImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/header.jpg',
    thumbnailImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/230410/capsule_231x87.jpg',
    screenshots: [],
    imageResolution: '1200x1800 (Cover) / 460x215 (Header)',
    imageSource: 'Official Steam Store CDN',
    copyrightOwner: 'Digital Extremes',
    usagePermission: 'Official Publisher Storefront Asset',
    gameplayVerified: false,
    status: 'verified',
  },
  {
    id: 'apex',
    title: 'APEX LEGENDS',
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/library_600x900_2x.jpg',
    heroImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg',
    thumbnailImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/capsule_231x87.jpg',
    screenshots: [],
    imageResolution: '1200x1800 (Cover) / 460x215 (Header)',
    imageSource: 'Official Steam Store CDN',
    copyrightOwner: 'Electronic Arts / Respawn Entertainment',
    usagePermission: 'Official Publisher Storefront Asset',
    gameplayVerified: false,
    status: 'verified',
  },
  {
    id: 'hollow-knight',
    title: 'HOLLOW KNIGHT',
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/library_600x900_2x.jpg',
    heroImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg',
    thumbnailImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/capsule_231x87.jpg',
    screenshots: [],
    imageResolution: '1200x1800 (Cover) / 460x215 (Header)',
    imageSource: 'Official Steam Store CDN',
    copyrightOwner: 'Team Cherry',
    usagePermission: 'Official Publisher Storefront Asset',
    gameplayVerified: false,
    status: 'verified',
  },
  {
    id: 'need-for-speed',
    title: 'NEED FOR SPEED: UNBOUND',
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/library_600x900_2x.jpg',
    heroImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/header.jpg',
    thumbnailImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/capsule_231x87.jpg',
    screenshots: [],
    imageResolution: '1200x1800 (Cover) / 460x215 (Header)',
    imageSource: 'Official Steam Store CDN',
    copyrightOwner: 'Electronic Arts / Criterion Games',
    usagePermission: 'Official Publisher Storefront Asset',
    gameplayVerified: false,
    status: 'verified',
  },
  {
    id: 'aether-drift-micro',
    title: 'AETHER DRIFT: MICRO',
    coverImage: 'procedural://aether-drift-micro',
    heroImage: 'procedural://aether-drift-micro',
    thumbnailImage: 'procedural://aether-drift-micro',
    screenshots: [],
    imageResolution: 'Vector / Responsive Canvas',
    imageSource: 'GAMEHUB Originals',
    copyrightOwner: 'GAMEHUB',
    usagePermission: 'Original Asset (MIT)',
    gameplayVerified: true,
    status: 'verified',
  },
  {
    id: 'void-runner',
    title: 'VOID RUNNER',
    coverImage: 'procedural://void-runner',
    heroImage: 'procedural://void-runner',
    thumbnailImage: 'procedural://void-runner',
    screenshots: [],
    imageResolution: 'Vector / Responsive Canvas',
    imageSource: 'GAMEHUB Originals',
    copyrightOwner: 'GAMEHUB',
    usagePermission: 'Original Asset (MIT)',
    gameplayVerified: true,
    status: 'verified',
  },
  {
    id: '2048',
    title: '2048',
    coverImage: 'procedural://2048',
    heroImage: 'procedural://2048',
    thumbnailImage: 'procedural://2048',
    screenshots: [],
    imageResolution: 'Vector / Responsive Grid',
    imageSource: 'GAMEHUB Originals',
    copyrightOwner: 'GAMEHUB (MIT-Inspired)',
    usagePermission: 'Original Asset (MIT)',
    gameplayVerified: true,
    status: 'verified',
  },
  {
    id: 'orbital-breaker',
    title: 'ORBITAL BREAKER',
    coverImage: 'procedural://orbital-breaker',
    heroImage: 'procedural://orbital-breaker',
    thumbnailImage: 'procedural://orbital-breaker',
    screenshots: [],
    imageResolution: 'Vector / Responsive Canvas',
    imageSource: 'GAMEHUB Originals',
    copyrightOwner: 'GAMEHUB',
    usagePermission: 'Original Asset (MIT)',
    gameplayVerified: true,
    status: 'verified',
  },
  {
    id: 'starlight-vanguard',
    title: 'STARLIGHT VANGUARD',
    coverImage: 'procedural://starlight-vanguard',
    heroImage: 'procedural://starlight-vanguard',
    thumbnailImage: 'procedural://starlight-vanguard',
    screenshots: [],
    imageResolution: 'Vector / Responsive Canvas',
    imageSource: 'GAMEHUB Originals',
    copyrightOwner: 'GAMEHUB',
    usagePermission: 'Original Asset (MIT)',
    gameplayVerified: true,
    status: 'verified',
  },
  {
    id: 'fortnite',
    title: 'FORTNITE',
    coverImage: '',
    heroImage: '',
    thumbnailImage: '',
    screenshots: [],
    imageResolution: 'Pending',
    imageSource: 'Pending Official Press Kit',
    copyrightOwner: 'Epic Games',
    usagePermission: 'pending',
    gameplayVerified: false,
    status: 'pending',
  },
  {
    id: 'genshin',
    title: 'GENSHIN IMPACT',
    coverImage: '',
    heroImage: '',
    thumbnailImage: '',
    screenshots: [],
    imageResolution: 'Pending',
    imageSource: 'Pending Official Press Kit',
    copyrightOwner: 'HoYoverse',
    usagePermission: 'pending',
    gameplayVerified: false,
    status: 'pending',
  },
];

/**
 * Audits the image library for missing images, duplicate URLs,
 * missing credits, missing usage permissions, and pending entries.
 */
export function auditImageLibrary() {
  const seenUrls = new Set();
  const issues = [];

  for (const item of IMAGE_LIBRARY) {
    if (!item.coverImage || !item.heroImage) {
      issues.push({ id: item.id, type: 'missing_image', message: `${item.title}: missing cover or hero image` });
    }
    if (item.heroImage && item.heroImage.startsWith('http')) {
      if (seenUrls.has(item.heroImage)) {
        issues.push({ id: item.id, type: 'duplicate_image', message: `${item.title}: duplicate heroImage URL` });
      }
      seenUrls.add(item.heroImage);
    }
    if (!item.copyrightOwner || !item.imageSource) {
      issues.push({ id: item.id, type: 'missing_credit', message: `${item.title}: missing copyrightOwner or imageSource` });
    }
    if (!item.usagePermission || item.usagePermission === 'pending') {
      issues.push({ id: item.id, type: 'pending_permission', message: `${item.title}: usage permission pending` });
    }
  }

  return {
    total: IMAGE_LIBRARY.length,
    verified: IMAGE_LIBRARY.filter((i) => i.status === 'verified').length,
    pending: IMAGE_LIBRARY.filter((i) => i.status === 'pending').length,
    native4KCount: 0, // Honesty guard: Steam storefront headers are 460x215, covers are 1200x1800
    issues,
  };
}
