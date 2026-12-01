/** Prefix internal path for GitHub Pages project sites (`base`) or root deploy. */
export function withBase(path: string): string {
  if (path.startsWith('http') || path.startsWith('#')) return path;
  const base = import.meta.env.BASE_URL;
  if (path === '/') return base;
  const segment = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${segment}`;
}

/** Pathname without `import.meta.env.BASE_URL` for active-nav checks. */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL;
  if (base === '/' || !pathname.startsWith(base)) {
    return pathname || '/';
  }
  const rest = pathname.slice(base.length);
  return rest ? (rest.startsWith('/') ? rest : `/${rest}`) : '/';
}