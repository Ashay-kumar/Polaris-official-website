// Where a kit request came from, read from the page link (?src=wa-share, or utm_source).
// Only a short slug is sent; anything else is ignored. The backend applies the same rule.
export function visitSource(): string | undefined {
  if (typeof window === "undefined") return undefined;
  const query = new URLSearchParams(window.location.search);
  const value = (query.get("src") ?? query.get("utm_source") ?? "").trim();
  return /^[A-Za-z0-9][A-Za-z0-9_-]{0,39}$/.test(value) ? value.toLowerCase() : undefined;
}
