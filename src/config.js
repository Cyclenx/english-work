// Central configuration for CropPulse Stake by AgriSense Tech Sdn. Bhd.

export const SITE_CONFIG = {
  companyName: 'AgriSense Tech Sdn. Bhd.',
  productName: 'CropPulse Stake',
  // TODO: Replace with the verified official inbox before production launch.
  email: 'hello@agrisensetech.my',
  // TODO: Replace placeholder URLs with live AgriSense Tech Sdn. Bhd. profiles.
  socials: {
    instagram: 'https://instagram.com/agrisensetech',
    facebook: 'https://facebook.com/agrisensetech',
    linkedin: 'https://linkedin.com/company/agrisensetech',
    whatsapp: 'https://wa.me/60000000000',
  },
  prices: {
    lite: 169,
    pro: 199,
    currency: 'RM',
  },
  assets: {
    studioPhoto: {
      original: '/images/croppulse-stake.jpeg',
      width: 1752,
      height: 2336,
      avifSrcSet:
        '/images/croppulse-stake-600.avif 600w, /images/croppulse-stake-1000.avif 1000w, /images/croppulse-stake-1600.avif 1600w',
      webpSrcSet:
        '/images/croppulse-stake-600.webp 600w, /images/croppulse-stake-1000.webp 1000w, /images/croppulse-stake-1600.webp 1600w',
      jpgSrcSet:
        '/images/croppulse-stake-600.jpg 600w, /images/croppulse-stake-1000.jpg 1000w, /images/croppulse-stake-1600.jpg 1600w',
      fallback: '/images/croppulse-stake-1000.jpg',
    },
    // Focal points (% of image width / height) derived from croppulse-stake.jpeg
    focalPoints: {
      solarPanel: { x: 45, y: 29 },
      antenna: { x: 50, y: 14 },
      bodyEngraving: { x: 46, y: 58 },
      agrisenseMark: { x: 46, y: 68 },
      ip68Seal: { x: 50, y: 78 },
      probeTips: { x: 49, y: 87 },
    },
  },
}
