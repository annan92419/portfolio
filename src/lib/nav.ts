function normalise(path: string): string {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function isActive(pathname: string, href: string): boolean {
  return normalise(pathname) === normalise(href);
}
