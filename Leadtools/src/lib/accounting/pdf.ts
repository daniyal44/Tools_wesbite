import { jsPDF } from 'jspdf';

export interface PdfTableOptions {
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
  /** Optional column fractions that sum to 1 (defaults to equal widths). */
  columnFractions?: number[];
  footnote?: string;
  fileName?: string;
}

/**
 * Downloads a simple text table as a PDF. Used for statements and vouchers,
 * where the content is already formatted for the reader. No external fonts or
 * assets are required, so it works offline in the browser.
 */
export function buildPdf(options: PdfTableOptions): jsPDF {
  const doc = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait' });
  const margin = 36;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - margin * 2;

  const fractions = options.columnFractions?.length
    ? options.columnFractions
    : options.headers.map(() => 1 / options.headers.length);
  const widths = fractions.map((fraction) => fraction * contentWidth);

  let y = margin + 8;
  doc.setFontSize(18);
  doc.text(options.title, margin, y);
  y += 20;

  if (options.subtitle) {
    doc.setFontSize(9);
    doc.text(options.subtitle, margin, y);
    y += 14;
  }

  doc.setLineWidth(0.75);
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  let x = margin;
  options.headers.forEach((header, index) => {
    doc.text(header, x, y);
    x += widths[index];
  });
  y += 12;
  doc.setFont('helvetica', 'normal');

  const rowHeight = 14;
  const maxY = pageHeight - margin;

  for (const row of options.rows) {
    if (y + rowHeight > maxY) {
      doc.addPage();
      y = margin;
    }
    x = margin;
    row.forEach((cell, index) => {
      doc.text(String(cell), x, y);
      x += widths[index];
    });
    y += rowHeight;
  }

  if (options.footnote) {
    if (y + 30 > maxY) {
      doc.addPage();
      y = margin;
    }
    doc.setFontSize(8);
    doc.text(options.footnote, margin, y + 10);
  }

  return doc;
}

export function downloadTablePdf(options: PdfTableOptions): void {
  buildPdf(options).save(options.fileName ?? `${slugify(options.title)}.pdf`);
}

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'statement'
  );
}
