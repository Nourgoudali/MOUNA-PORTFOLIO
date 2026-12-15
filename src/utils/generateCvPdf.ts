import { jsPDF } from 'jspdf';
import { translations } from '../i18n/translations';
import { Language } from '../types/portfolio';
import profilePhoto from '../../PROFIL 1.jpeg';

async function loadImageAsDataUrl(src: string): Promise<string | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

/**
 * Serves the exact original CV PDF if placed at public/cv/Wifak_Mouna_CV.pdf,
 * otherwise generates an A4 PDF mirroring the original CV layout.
 */
export async function downloadCvPdf(language: Language): Promise<void> {
  try {
    const staticCvUrl = `${import.meta.env.BASE_URL}cv/Wifak_Mouna_CV.pdf`;
    const staticCheck = await fetch(staticCvUrl, { method: 'HEAD' });
    const contentType = staticCheck.headers.get('content-type') || '';
    if (staticCheck.ok && contentType.includes('pdf')) {
      const link = document.createElement('a');
      link.href = staticCvUrl;
      link.download = 'CV_Wifak_Mouna.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
  } catch {
    // Fall back to dynamic PDF generation matching the original CV
  }

  const pdfLang: 'fr' | 'en' = language === 'en' ? 'en' : 'fr';
  const data = translations[pdfLang];
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Match original CV royal blue accent (#14089E)
  const cvBlue: [number, number, number] = [20, 8, 158];
  const darkText: [number, number, number] = [20, 20, 20];
  const mutedText: [number, number, number] = [55, 65, 81];

  // Top-left portrait photo
  const photoDataUrl = await loadImageAsDataUrl(profilePhoto);
  if (photoDataUrl) {
    try {
      doc.addImage(photoDataUrl, 'JPEG', margin, 10, 29, 35);
    } catch {
      // Ignore if image fails
    }
  }

  const headerX = photoDataUrl ? margin + 38 : margin;
  doc.setTextColor(...cvBlue);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('WIFAK MOUNA', headerX, 20);

  doc.setTextColor(...darkText);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(
    pdfLang === 'fr'
      ? 'Technicienne spécialisée en exploitation logistique'
      : 'Specialized Technician in Logistics Operations',
    headerX,
    27
  );

  // Horizontal info bar
  doc.setDrawColor(...cvBlue);
  doc.setLineWidth(0.35);
  doc.line(headerX, 34, pageWidth - margin, 34);
  doc.setFontSize(9);
  doc.setTextColor(...darkText);
  doc.text(
    `+212 7.73.61.33.73    |    mounawifak2004@gmail.com    |    ${pdfLang === 'fr' ? 'Ben Guerir' : 'Ben Guerir, Morocco'}`,
    headerX,
    39.5
  );
  doc.line(headerX, 42, pageWidth - margin, 42);

  let y = 55;

  const addSectionHeader = (title: string) => {
    if (y > 268) {
      doc.addPage();
      y = 16;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12.5);
    doc.setTextColor(...cvBlue);
    doc.text(title, margin, y);
    doc.setDrawColor(...cvBlue);
    doc.setLineWidth(0.35);
    doc.line(margin, y + 1.5, pageWidth - margin, y + 1.5);
    y += 6.5;
  };

  // PROFIL
  addSectionHeader(pdfLang === 'fr' ? 'PROFIL' : 'PROFILE');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...darkText);
  const profilText = data.about.paragraphs.join('\n');
  const profilLines = doc.splitTextToSize(profilText, contentWidth);
  doc.text(profilLines, margin, y);
  y += profilLines.length * 4.2 + 5;

  // EXPÉRIENCE
  addSectionHeader(pdfLang === 'fr' ? 'EXPÉRIENCE' : 'EXPERIENCE');
  for (const exp of data.experience.items) {
    if (y > 265) {
      doc.addPage();
      y = 16;
    }
    doc.setFont('helvetica', 'bolditalic');
    doc.setFontSize(9.8);
    doc.setTextColor(...darkText);
    const titleLine = `${exp.company} (${exp.location}) — ${exp.role} — ${exp.period}`;
    const wrappedTitle = doc.splitTextToSize(titleLine, contentWidth);
    doc.text(wrappedTitle, margin, y);
    y += wrappedTitle.length * 4.4;

    if (exp.responsibilities.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...mutedText);
      for (const item of exp.responsibilities) {
        const bulletLines = doc.splitTextToSize(`•  ${item}`, contentWidth - 4);
        if (y + bulletLines.length * 4 > 280) {
          doc.addPage();
          y = 16;
        }
        doc.text(bulletLines, margin + 3, y);
        y += bulletLines.length * 4;
      }
      y += 2;
    } else {
      y += 1.5;
    }
  }
  y += 3;

  // ÉDUCATION / FORMATION
  addSectionHeader(pdfLang === 'fr' ? 'ÉDUCATION/FORMATION' : 'EDUCATION & TRAINING');
  for (const edu of data.education.items) {
    if (y > 268) {
      doc.addPage();
      y = 16;
    }
    doc.setFont('helvetica', 'bolditalic');
    doc.setFontSize(9.8);
    doc.setTextColor(...darkText);
    doc.text(edu.degree, margin, y);
    y += 4.3;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.text(`${edu.institution} (${edu.location}) — ${edu.period}`, margin, y);
    y += 4.2;

    if (edu.details) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(...mutedText);
      for (const detail of edu.details) {
        doc.text(detail, margin, y);
        y += 4;
      }
    }
    y += 1.8;
  }
  y += 3;

  // COMPÉTENCES PERSONNELLES (2 columns like original CV)
  if (y > 245) {
    doc.addPage();
    y = 16;
  }
  addSectionHeader(pdfLang === 'fr' ? 'COMPÉTENCES PERSONNELLES' : 'PERSONAL SKILLS');

  const colLeftX = margin;
  const colRightX = pageWidth / 2 + 8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...cvBlue);
  doc.text(pdfLang === 'fr' ? 'Qualités:' : 'Qualities:', colLeftX, y);
  doc.text(pdfLang === 'fr' ? 'Langues:' : 'Languages:', colRightX, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.2);
  doc.setTextColor(...darkText);

  const maxRows = Math.max(
    data.skillsSection.personalSkills.length,
    data.skillsSection.languages.length
  );
  for (let i = 0; i < maxRows; i++) {
    const skill = data.skillsSection.personalSkills[i];
    const lang = data.skillsSection.languages[i];
    if (skill) {
      doc.text(`•  ${skill.label}`, colLeftX + 2, y);
    }
    if (lang) {
      doc.text(`•  ${lang.name} : ${lang.level}`, colRightX + 2, y);
    }
    y += 4.6;
  }

  doc.save(pdfLang === 'en' ? 'CV_Wifak_Mouna_EN.pdf' : 'CV_Wifak_Mouna_FR.pdf');
}
