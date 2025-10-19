'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function ReportClient() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    const reportElement = document.querySelector('.print-container') as HTMLElement;
    
    if (reportElement) {
      // Temporarily add a class to ensure all content is visible for capture
      document.body.classList.add('pdf-capture');

      const canvas = await html2canvas(reportElement, {
        scale: 2, // Increase scale for better resolution
        useCORS: true,
        backgroundColor: '#0f172a' // Match dark background
      });

      // Remove the class after capture
      document.body.classList.remove('pdf-capture');

      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const ratio = canvasWidth / canvasHeight;
      const imgWidth = pdfWidth;
      const imgHeight = imgWidth / ratio;
      
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      
      pdf.save('TrustLens-AI-Report.pdf');
    }
    setIsGenerating(false);
  };

  return (
    <Button onClick={handleDownload} disabled={isGenerating} className="bg-gradient-to-r from-primary/80 to-accent/80 text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-primary hover:to-accent">
      <Download className="mr-2 h-4 w-4" />
      {isGenerating ? 'Generating...' : 'Download PDF'}
    </Button>
  );
}
