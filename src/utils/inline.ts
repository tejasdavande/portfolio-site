const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export function boldToHtml(text: string) {
  return text.replace(/[&<>"]/g, (c) => escapes[c]).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

export function stripBold(text: string) {
  return text.replace(/\*\*/g, '');
}

export function cleanPath(pathname: string) {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
  return p === '' ? '/' : p;
}
