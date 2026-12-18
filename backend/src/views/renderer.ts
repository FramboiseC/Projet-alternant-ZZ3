export interface PageOptions {
  title: string;
  activePath: string;
  content: string;
  scripts?: string;
}

/* This function escapes HTML special characters to prevent XSS attacks. */
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderPage({ title, activePath, content, scripts = '' }: PageOptions): string {
  const nav = [
    { href: '/', label: 'Accueil' },
    { href: '/folder', label: 'Dossier' },
  ]
    .map(
      (item) =>
        `<a href="${item.href}" class="${activePath === item.href ? 'active' : ''}">${item.label}</a>`,
    )
    .join('');

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
</head>
<body>
  <header><nav>${nav}</nav></header>
  <main>${content}</main>
  ${scripts}
</body>
</html>`;
}