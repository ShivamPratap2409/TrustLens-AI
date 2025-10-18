'use client';

import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

export default function ReportClient() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Button onClick={handlePrint} className="bg-gradient-to-r from-primary/80 to-accent/80 text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-primary hover:to-accent">
      <Printer className="mr-2 h-4 w-4" />
      Print to PDF
    </Button>
  );
}
