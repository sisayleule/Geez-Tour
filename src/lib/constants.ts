export const CONTAINER_MAX_WIDTH = 1200;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

export const HEADER_SCROLL_THRESHOLD = 48;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://geeztour.com'
).replace(/\/+$/, '');
