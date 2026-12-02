import { jsPDF } from 'jspdf';
import { PORTFOLIO_DATA } from '../config/portfolio';

/**
 * Generates and downloads a clean, editorial-grade PDF CV directly from PORTFOLIO_DATA.
 * Ensures the "Download My CV" action always works reliably with up-to-date details.
 */
export function downloadPortfolioCV(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const { personal, about, experience, techEcosystem, projects, education } = PORTFOLIO_DATA;

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 52;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(34);
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(180, 145, 0);
    doc.text(title.toUpperCase(), marginX, y);
    y += 6;
    doc.setDrawColor(215, 210, 190);
    doc.setLineWidth(0.6);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 16;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(12, 12, 12);
  doc.text(personal.fullName.toUpperCase(), marginX, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(180, 145, 0);
  doc.text(personal.roleLabel, marginX, y);
  y += 16;

  doc.setFontSize(9);
  doc.setTextColor(75, 85, 99);
  const contactLine = `${personal.email}   |   ${personal.phone}   |   ${personal.linkedinHandle}`;
  doc.text(contactLine, marginX, y);
  y += 14;

  // Summary
  addSectionTitle('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(31, 41, 55);
  about.paragraphs.forEach((paragraph) => {
    const lines = doc.splitTextToSize(paragraph, contentWidth) as string[];
    ensureSpace(lines.length * 13 + 8);
    doc.text(lines, marginX, y);
    y += lines.length * 13 + 6;
  });

  // Experience
  addSectionTitle('Experience');
  experience.forEach((exp) => {
    ensureSpace(50);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(12, 16, 24);
    doc.text(`${exp.role} — ${exp.company}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(exp.period, pageWidth - marginX, y, { align: 'right' });
    y += 15;

    doc.setFontSize(9.2);
    doc.setTextColor(31, 41, 55);
    exp.responsibilities.forEach((item) => {
      const wrapped = doc.splitTextToSize(`•  ${item}`, contentWidth - 8) as string[];
      ensureSpace(wrapped.length * 12.5 + 4);
      doc.text(wrapped, marginX + 4, y);
      y += wrapped.length * 12.5 + 3;
    });
    y += 4;
  });

  // Projects
  addSectionTitle('Selected Engineering Projects');
  projects.forEach((project) => {
    ensureSpace(64);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(12, 16, 24);
    doc.text(`${project.number}. ${project.title}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(project.technologies.join(' · '), pageWidth - marginX, y, { align: 'right' });
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(31, 41, 55);
    const overviewLines = doc.splitTextToSize(project.overview, contentWidth) as string[];
    ensureSpace(overviewLines.length * 12.5 + 10);
    doc.text(overviewLines, marginX, y);
    y += overviewLines.length * 12.5 + 5;

    const featureLine = `Key Capabilities: ${project.keyFeatures.map((f) => f.title).join(', ')}.`;
    const featureWrapped = doc.splitTextToSize(featureLine, contentWidth) as string[];
    ensureSpace(featureWrapped.length * 12 + 8);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    doc.text(featureWrapped, marginX, y);
    y += featureWrapped.length * 12 + 10;
  });

  // Technical Skills
  addSectionTitle('Technical Ecosystem');
  techEcosystem.forEach((cat) => {
    const line = `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`;
    const wrapped = doc.splitTextToSize(line, contentWidth) as string[];
    ensureSpace(wrapped.length * 13 + 4);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(12, 16, 24);
    doc.text(`${cat.title}:`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const itemsText = cat.items.map((i) => i.name).join(' · ');
    const itemsWrapped = doc.splitTextToSize(itemsText, contentWidth - 125) as string[];
    doc.text(itemsWrapped, marginX + 125, y);
    y += Math.max(1, itemsWrapped.length) * 13 + 3;
  });

  // Education
  addSectionTitle('Education & Certification');
  education.forEach((edu) => {
    ensureSpace(36);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(12, 16, 24);
    doc.text(edu.field, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(edu.credential, pageWidth - marginX, y, { align: 'right' });
    y += 13;

    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    doc.text(`${edu.focus} — ${edu.highlights.join(', ')}`, marginX, y);
    y += 16;
  });

  doc.save(personal.cvFileName);
}
