export function getProductPageHref(productId) {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}#/product/${encodeURIComponent(productId)}`;
}

export function getHomeHref(sectionHash = '#gallery') {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${sectionHash}`;
}

export function parseProductSlugFromHash(hash = window.location.hash) {
  if (!hash) return null;
  const match = hash.match(/^#\/product\/([^/?#]+)/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}
