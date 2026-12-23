export function publicPage(value: string) {
  const trimmed = value.trim();
  if (!trimmed || /[\s\\]/.test(trimmed) || (trimmed.includes("://") && !/^https?:\/\//i.test(trimmed))) return;
  let url;
  try {
    url = new URL(trimmed.includes("://") ? trimmed : "https://" + trimmed);
  } catch {
    return;
  }
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port ||
      !/^([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i.test(url.hostname)) return;
  // Only include the public page, never tracking parameters or a share token.
  return url.origin + url.pathname;
}
