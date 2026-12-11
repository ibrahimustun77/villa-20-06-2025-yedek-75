import type { SyntheticEvent } from 'react';

// Supabase Storage photos are the original uploads (often 4K, ~500 KB). Cloudflare Image
// Transformations on thermaprime.com.tr serve resized AVIF/WebP copies of them through
// /cdn-cgi/image/. The Supabase host is allowed as a source in the Cloudflare dashboard.
const SUPABASE_PUBLIC = 'https://ljzwykusbmutghjtyeiq.supabase.co/storage/v1/object/public/';
const SITE_ORIGIN = 'https://thermaprime.com.tr';

// On the live site the path is same-origin; elsewhere (local dev, previews) use the live host.
const transformOrigin = () =>
  typeof window !== 'undefined' && /(^|\.)thermaprime\.com\.tr$/.test(window.location.hostname)
    ? ''
    : SITE_ORIGIN;

const isResizable = (src?: string | null): src is string => !!src && src.startsWith(SUPABASE_PUBLIC);

/** URL of `src` resized to at most `width` px wide. Non-Supabase images are returned unchanged. */
export const resizedImage = (src: string, width: number, quality = 80): string =>
  isResizable(src)
    ? `${transformOrigin()}/cdn-cgi/image/width=${width},quality=${quality},format=auto,fit=scale-down/${src}`
    : src;

/** srcSet for `src` at the given widths, or undefined for non-Supabase images. */
export const resizedSrcSet = (src: string, widths: number[]): string | undefined =>
  isResizable(src) ? widths.map((w) => `${resizedImage(src, w)} ${w}w`).join(', ') : undefined;

/**
 * onError handler: if the resized copy fails (transformations off, quota reached), load the
 * original file instead; if that fails too, use `lastResort` when given.
 */
export const fallbackToOriginal =
  (original: string, lastResort?: string) => (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // Keyed by the original URL: galleries reuse the same <img> for different photos
    if (img.dataset.fallback !== original) {
      img.dataset.fallback = original;
      img.removeAttribute('srcset');
      img.src = original;
    } else if (lastResort && !img.src.endsWith(lastResort)) {
      img.src = lastResort;
    }
  };
