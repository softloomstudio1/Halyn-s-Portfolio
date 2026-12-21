import type { PortfolioProfile } from '../types/portfolio.ts';

function sanitizePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '·') return '-';
      if (ch === '–' || ch === '—') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean, valid single-page PDF 1.4 document in memory and triggers download
 * without relying on popups or window.open.
 */
export function downloadResumePdf(profile: PortfolioProfile): void {
  const commands: string[] = [];
  let y = 748;
  const left = 54;

  const pushText = (text: string, size: number, bold = false, spacing = 16) => {
    if (y < 52) return;
    const font = bold ? 'F2' : 'F1';
    commands.push(`BT /${font} ${size} Tf ${left} ${y} Td (${sanitizePdfText(text)}) Tj ET`);
    y -= spacing;
  };

  const pushRule = () => {
    if (y < 52) return;
    commands.push(`0.85 0.86 0.88 RG 0.7 w ${left} ${y + 6} m 558 ${y + 6} l S`);
    y -= 10;
  };

  // Header
  pushText(profile.name, 20, true, 20);
  pushText(`${profile.title} | ${profile.location}`, 11, false, 15);
  pushText(`${profile.email} | LinkedIn: ${profile.linkedinUrl}`, 9.5, false, 18);
  pushRule();

  // Summary
  pushText('PROFILE', 10, true, 14);
  for (const line of wrapText(profile.heroDescription, 90)) {
    pushText(line, 9.5, false, 13);
  }
  y -= 6;
  pushRule();

  // Experience
  pushText('EXPERIENCE & PRODUCT DESIGN PRACTICE', 10, true, 15);
  for (const exp of profile.resumeExperience) {
    pushText(`${exp.role} - ${exp.organization} (${exp.period})`, 10, true, 13);
    pushText(exp.type, 8.5, false, 12);
    for (const bullet of exp.highlights) {
      const wrapped = wrapText(`- ${bullet}`, 88);
      for (const line of wrapped) {
        pushText(line, 9, false, 12);
      }
    }
    y -= 5;
  }
  pushRule();

  // Capabilities & Tools
  pushText('CORE DISCIPLINES & TOOLS', 10, true, 14);
  pushText(`Disciplines: ${profile.disciplines.join(' / ')}`, 9.5, false, 13);
  for (const line of wrapText(`Tools: ${profile.tools.join(', ')}`, 90)) {
    pushText(line, 9.5, false, 13);
  }
  y -= 5;
  pushRule();

  // Education
  pushText('EDUCATION & SPECIALIZATION', 10, true, 14);
  for (const line of wrapText(profile.resumeEducation, 90)) {
    pushText(line, 9.5, false, 13);
  }

  const streamContent = commands.join('\n');
  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n'
  );
  objects.push(
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
  );
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = profile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.href = url;
  link.download = `${safeName}-product-brand-designer-resume.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
