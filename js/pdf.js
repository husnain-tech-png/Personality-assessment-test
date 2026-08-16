import { showToast } from './ui.js';

export function generatePDF(scores, dimensionsData, interpretations, profile) {
  if (!scores) {
    showToast('No results to export', 'error');
    return;
  }
  showToast('Preparing your PDF report...', 'info');
  
  if (!window.jspdf) {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js';
    script.onload = () => buildPDF(scores, dimensionsData, interpretations, profile);
    script.onerror = () => showToast('Unable to load PDF generator. Please check your connection or use the Print button.', 'error');
    document.head.appendChild(script);
  } else {
    buildPDF(scores, dimensionsData, interpretations, profile);
  }
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  return [ (bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255 ];
}

function buildPDF(scores, dimensionsData, interpretations, profile) {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });
    
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    
    // Header
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, pageWidth, 24, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('Persona — Big Five Personality Assessment', margin, 15);
    
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Generated: ${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}`, margin, 32);
    
    let y = 40;
    
    // Dimension Scores Section
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text('Personality Dimension Scores', margin, y);
    y += 8;
    
    const keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'stability'];
    
    keys.forEach(key => {
      const score = scores[key] !== undefined ? scores[key] : 0;
      const dim = dimensionsData[key];
      const interp = interpretations[key];
      const [r, g, b] = hexToRgb(dim.color || '#2563EB');
      
      if (y > 240) {
        doc.addPage();
        y = 20;
      }
      
      // Dimension Name & Score
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(dim.name, margin, y);
      
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(r, g, b);
      const scoreText = `${score}/100 (${interp.bandLabel || interp.band})`;
      doc.text(scoreText, pageWidth - margin, y, { align: 'right' });
      y += 4;
      
      // Progress Bar Track
      doc.setFillColor(226, 232, 240);
      doc.roundedRect(margin, y, contentWidth, 5, 1.5, 1.5, 'F');
      
      // Progress Bar Fill
      doc.setFillColor(r, g, b);
      const barFillWidth = Math.max((score / 100) * contentWidth, 2);
      doc.roundedRect(margin, y, barFillWidth, 5, 1.5, 1.5, 'F');
      y += 8;
      
      // Summary Description
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      const summaryLines = doc.splitTextToSize(interp.summary, contentWidth);
      doc.text(summaryLines, margin, y);
      y += summaryLines.length * 4.2 + 6;
    });
    
    // Page 2: Personality Profile & Growth Opportunities
    doc.addPage();
    y = 20;
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(15, 23, 42);
    doc.text('Holistic Personality Profile', margin, y);
    y += 8;
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(51, 65, 85);
    const overviewLines = doc.splitTextToSize(profile.overview, contentWidth);
    doc.text(overviewLines, margin, y);
    y += overviewLines.length * 4.8 + 8;
    
    // Core Tendencies
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('Core Behavioral Tendencies', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    const coreLines = doc.splitTextToSize(profile.coreTendencies, contentWidth);
    doc.text(coreLines, margin, y);
    y += coreLines.length * 4.5 + 8;
    
    // Natural Strengths
    if (profile.strengths && profile.strengths.length) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text('Natural Strengths', margin, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      profile.strengths.slice(0, 4).forEach(str => {
        const strLines = doc.splitTextToSize(`• ${str}`, contentWidth - 4);
        doc.text(strLines, margin + 2, y);
        y += strLines.length * 4.2 + 2;
      });
      y += 6;
    }
    
    // Growth Opportunities
    if (profile.growthOpportunities && profile.growthOpportunities.length) {
      if (y > 230) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text('Growth Opportunities', margin, y);
      y += 6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      profile.growthOpportunities.slice(0, 4).forEach(opp => {
        const oppLines = doc.splitTextToSize(`• ${opp}`, contentWidth - 4);
        doc.text(oppLines, margin + 2, y);
        y += oppLines.length * 4.2 + 2;
      });
      y += 6;
    }
    
    // Disclaimer Footer on all pages
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(148, 163, 184);
      doc.text('Disclaimer: For educational & self-reflection purposes only. Not a clinical diagnostic instrument.', margin, 287);
      doc.setFont('helvetica', 'normal');
      doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, 287, { align: 'right' });
    }
    
    doc.save('persona-personality-results.pdf');
    showToast('PDF report downloaded successfully!', 'success');
  } catch (err) {
    console.error('PDF error:', err);
    showToast('Failed to generate PDF. You can also print the page directly.', 'error');
  }
}
