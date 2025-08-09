import React, { useState, useRef } from 'react';
import { PortfolioForm } from './components/PortfolioForm';
import { PortfolioPreview } from './components/PortfolioPreview';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import type { PortfolioData } from './types';
import { INITIAL_PORTFOLIO_DATA } from './constants';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(INITIAL_PORTFOLIO_DATA);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = () => {
    const input = previewRef.current;
    if (!input) {
      console.error("Preview element not found");
      return;
    }

    const originalShadow = input.style.boxShadow;
    input.style.boxShadow = 'none'; // Hide shadow for cleaner capture

    html2canvas(input, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      logging: false,
    }).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'pt',
        format: 'a4'
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      
      const ratio = canvasWidth / pdfWidth;
      const totalPdfHeight = canvasHeight / ratio;

      let yPosition = 0;
      let heightLeft = totalPdfHeight;

      // Add the first page
      pdf.addImage(imgData, 'PNG', 0, yPosition, pdfWidth, totalPdfHeight);
      heightLeft -= pdfHeight;

      // Add subsequent pages if content is long
      while (heightLeft > 0) {
        yPosition -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, yPosition, pdfWidth, totalPdfHeight);
        heightLeft -= pdfHeight;
      }
      
      const fileName = `${portfolioData.personalInfo.name.replace(/\s/g, '_') || 'Portfolio'}_Resume.pdf`;
      pdf.save(fileName);

    }).finally(() => {
      // Restore shadow after capture
      input.style.boxShadow = originalShadow;
    });
  };


  return (
    <div className="min-h-screen bg-slate-100/50 text-slate-800 font-sans">
      <Header onDownloadPdf={handleDownloadPdf} />
      <main className="container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <PortfolioForm portfolioData={portfolioData} setPortfolioData={setPortfolioData} />
          <div className="sticky top-[74px]">
            <PortfolioPreview ref={previewRef} portfolioData={portfolioData} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;