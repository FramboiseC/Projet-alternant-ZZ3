import { escapeHtml, renderPage } from './renderer.js';

export interface PdfItem {
  title: string;
  url: string;
}

export interface FolderData {
  firstName: string;
  lastName: string;
  pdfs: PdfItem[];
}

function isSafePdfUrl(url: string): boolean {
  return url.startsWith('/files/') || url.startsWith('https://');
}

export function renderFolderPage(data: FolderData): string {
  const listePdf =
    data.pdfs.length === 0
      ? '<p>Aucun PDF disponible.</p>'
      : `<ul>${data.pdfs
          .map((pdf) => {
            const safeUrl = isSafePdfUrl(pdf.url) ? escapeHtml(pdf.url) : '#';
            return `<li><a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(pdf.title)}</a></li>`;
          })
          .join('')}</ul>`;

    return renderPage({
        title: `Dossier de ${data.firstName} ${data.lastName}`,
        activePath: '/folder',
        content: `
        <section class="card">
            <h1>${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</h1>
            <h2>Documents PDF</h2>
            ${listePdf}
        </section>
        `,
    });
}