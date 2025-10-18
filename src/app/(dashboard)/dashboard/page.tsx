'use client';

import { useState, useEffect } from 'react';
import PageHeader from '@/components/common/page-header';
import { mockAssessmentResult } from '@/lib/data';
import ScoreCard from '@/components/dashboard/score-card';
import DomainRadarChart from '@/components/dashboard/domain-radar-chart';
import ScoreBarChart from '@/components/dashboard/score-bar-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FileDown } from 'lucide-react';
import type { AssessmentResult } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

const levelColorMap = {
  'Ad-hoc': 'text-red-400',
  'Developing': 'text-orange-400',
  'Defined': 'text-yellow-400',
  'Managed': 'text-blue-400',
  'Optimized': 'text-green-400',
};

function DashboardSkeleton() {
    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div className='space-y-2'>
                <Skeleton className="h-9 w-72" />
                <Skeleton className="h-6 w-96" />
            </div>
          <Skeleton className="h-11 w-44" />
        </div>
  
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
  
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

export default function DashboardPage() {
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedResult = localStorage.getItem('latestAssessmentResult');
      if (savedResult) {
        setAssessmentResult(JSON.parse(savedResult));
      } else {
        setAssessmentResult(mockAssessmentResult);
      }
    } catch (error) {
      console.error("Failed to load assessment from local storage", error);
      setAssessmentResult(mockAssessmentResult);
    } finally {
        setIsLoading(false);
    }
  }, []);

  if (isLoading || !assessmentResult) {
    return <DashboardSkeleton />;
  }

  const { scores, overallMaturity, maturityLevel, userInfo } = assessmentResult;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <PageHeader
          title="Assessment Dashboard"
          description={`Results for ${userInfo.companyName}`}
        />
        <Button asChild className="bg-gradient-to-r from-primary/80 to-accent/80 text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-primary hover:to-accent">
          <Link href="/report">
            <FileDown className="mr-2 h-4 w-4" />
            Download Report
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <ScoreCard title="Overall Maturity" value={`${overallMaturity.toFixed(1)}%`} />
        <Card className="glass-card flex flex-col justify-center items-center p-6">
          <CardTitle className="text-sm font-medium text-muted-foreground">Maturity Level</CardTitle>
          <p className={`text-4xl font-bold mt-2 ${levelColorMap[maturityLevel]}`}>{maturityLevel}</p>
        </Card>
        <ScoreCard title="Domains Assessed" value={scores.length} />
        <ScoreCard title="Highest Score" value={`${Math.max(...scores.map(s => s.score)).toFixed(1)}%`} description={scores.find(s => s.score === Math.max(...scores.map(s => s.score)))?.domainName} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Domain Maturity Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <DomainRadarChart data={scores} />
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Scores by Domain</CardTitle>
          </CardHeader>
          <CardContent>
            <ScoreBarChart data={scores} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
