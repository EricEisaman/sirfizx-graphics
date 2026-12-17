const rawBase = import.meta.env?.BASE_URL ?? "/";

export const BASE_PATH = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export function withBase(path) {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\?)/i.test(path)) {
    return path;
  }
  if (
    BASE_PATH !== "/" &&
    (path === BASE_PATH.slice(0, -1) || path.startsWith(BASE_PATH))
  ) {
    return path;
  }
  const cleanPath = path.startsWith("/")
    ? path.slice(1)
    : path.replace(/^\.\//, "");
  return `${BASE_PATH}${cleanPath}`;
}
