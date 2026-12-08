// Gallery items list.
// Add new photographs to /public/gallery/ and register them here with exists: true.
// Only items with verified files in /public/ are rendered on the live page.

export const GALLERY_ITEMS = [
  {
    id: 'stake-studio-full',
    category: 'hardware',
    src: '/images/croppulse-stake-1000.jpg',
    avifSrcSet:
      '/images/croppulse-stake-600.avif 600w, /images/croppulse-stake-1000.avif 1000w, /images/croppulse-stake-1600.avif 1600w',
    webpSrcSet:
      '/images/croppulse-stake-600.webp 600w, /images/croppulse-stake-1000.webp 1000w, /images/croppulse-stake-1600.webp 1600w',
    jpgSrcSet:
      '/images/croppulse-stake-600.jpg 600w, /images/croppulse-stake-1000.jpg 1000w, /images/croppulse-stake-1600.jpg 1600w',
    width: 1752,
    height: 2336,
    aspectClass: 'aspect-[3/4]',
    crop: null,
    titleKey: 'stakeFullTitle',
    captionKey: 'stakeFullCaption',
    altKey: 'stakeFullAlt',
  },
  {
    id: 'stake-detail-solar',
    category: 'hardware',
    src: '/images/croppulse-stake-1000.jpg',
    width: 1752,
    height: 2336,
    aspectClass: 'aspect-[4/3]',
    crop: { objectPosition: '45% 29%', scale: 2.35, origin: '45% 29%' },
    titleKey: 'solarTitle',
    captionKey: 'solarCaption',
    altKey: 'solarAlt',
  },
  {
    id: 'stake-detail-probes',
    category: 'hardware',
    src: '/images/croppulse-stake-1000.jpg',
    width: 1752,
    height: 2336,
    aspectClass: 'aspect-[4/3]',
    crop: { objectPosition: '49% 85%', scale: 2.6, origin: '49% 85%' },
    titleKey: 'probesTitle',
    captionKey: 'probesCaption',
    altKey: 'probesAlt',
  },
  {
    id: 'stake-detail-body',
    category: 'hardware',
    src: '/images/croppulse-stake-1000.jpg',
    width: 1752,
    height: 2336,
    aspectClass: 'aspect-[3/4]',
    crop: { objectPosition: '46% 62%', scale: 1.9, origin: '46% 62%' },
    titleKey: 'bodyTitle',
    captionKey: 'bodyCaption',
    altKey: 'bodyAlt',
  },
]
