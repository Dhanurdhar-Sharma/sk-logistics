/**
 * Normalizes internal links and asset paths so they work both at root ('/')
 * and under a GitHub Pages project subpath ('/repo-name/').
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL || '/';
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${cleanPath}`;
}

export function isActivePath(currentPath: string, targetPath: string): boolean {
  const base = import.meta.env.BASE_URL || '/';
  const stripBase = (p: string) => {
    let out = p;
    if (base !== '/' && out.startsWith(base)) {
      out = out.slice(base.length - 1);
    }
    return out.replace(/\/+$/, '') || '/';
  };
  const current = stripBase(currentPath);
  const target = stripBase(targetPath);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
