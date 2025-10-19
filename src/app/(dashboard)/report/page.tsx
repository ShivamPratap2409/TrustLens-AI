'use client';

import { useState, useEffect, useMemo } from 'react';
import PageHeader from '@/components/common/page-header';
import { suggestPdfReportContent } from '@/ai/flows/suggest-pdf-report-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DomainRadarChart from '@/components/dashboard/domain-radar-chart';
import ScoreBarChart from '@/components/dashboard/score-bar-chart';
import ReportClient from './report-client';
import Logo from '@/components/common/logo';
import { mockAssessmentResult } from '@/lib/data';
import type { AssessmentResult } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function ReportSkeleton() {
  return (
    <div>
      <div className="no-print mb-8 flex justify-between items-center">
        <div className="space-y-2">
            <Skeleton className="h-9 w-64" />
            <Skeleton className="h-6 w-96" />
        </div>
        <Skeleton className="h-11 w-40" />
      </div>
      <Card className="p-8 shadow-2xl">
        <div className="text-center mb-12">
            <div className="flex justify-center mb-4"><Skeleton className="h-8 w-32" /></div>
            <Skeleton className="h-10 w-3/4 mx-auto" />
            <Skeleton className="h-7 w-1/2 mx-auto mt-2" />
            <Skeleton className="h-5 w-1/4 mx-auto mt-1" />
        </div>
        <Card className="glass-card mb-8">
            <CardHeader><CardTitle>Executive Summary</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
            </CardContent>
        </Card>
        <div className="h-8" /> 
        <Skeleton className="h-8 w-1/3 mb-6" />
        <div className="grid grid-cols-1 gap-8 print:grid-cols-2">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
        </div>
      </Card>
    </div>
  )
}

function AISummary({ assessmentResult }: { assessmentResult: AssessmentResult }) {
  const [suggestedSections, setSuggestedSections] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(true);

  useEffect(() => {
    const generateAiContent = async () => {
      if (!assessmentResult) return;
      
      setIsAiLoading(true);

      const domainScores = assessmentResult.scores.reduce((acc, score) => {
        acc[score.domainName] = score.score;
        return acc;
      }, {} as Record<string, number>);

      const recommendationMap = assessmentResult.recommendations.reduce((acc, rec) => {
        acc[rec.domainName] = rec.recommendations;
        return acc;
      }, {} as Record<string, string[]>);

      try {
        const aiContent = await suggestPdfReportContent({
          clientName: assessmentResult.userInfo.companyName,
          domainScores,
          recommendations: recommendationMap,
        });
        setSuggestedSections(aiContent.suggestedSections);
      } catch (aiError) {
        console.error("Failed to generate AI content", aiError);
        setSuggestedSections(["An error occurred while generating the report summary."]);
      } finally {
        setIsAiLoading(false);
      }
    };

    generateAiContent();
  }, [assessmentResult]);

  if (isAiLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-3/4" />
      </div>
    )
  }

  return (
    <>
      {suggestedSections.map((section, index) => (
        <p key={index}>{section}</p>
      ))}
    </>
  );
}


export default function ReportPage() {
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    let result: AssessmentResult;
    try {
      const savedResult = localStorage.getItem('latestAssessmentResult');
      result = savedResult ? JSON.parse(savedResult) : mockAssessmentResult;
      setAssessmentResult(result);
    } catch (error) {
      console.error("Failed to load assessment from local storage", error);
      result = mockAssessmentResult;
      setAssessmentResult(result);
    }
    setIsLoading(false);
  }, []);

  if (isLoading || !assessmentResult) {
    return <ReportSkeleton />;
  }

  const { userInfo, scores, recommendations, overallMaturity, maturityLevel } = assessmentResult;
  
  return (
    <div>
      <div className="no-print mb-8 flex justify-between items-center">
         <PageHeader
            title="Download Report"
            description="Preview and print your complete AI Maturity Assessment report."
        />
        <ReportClient />
      </div>

      <div className="print-container bg-background text-foreground">
        <Card className="p-8 shadow-2xl print:shadow-none print:border-0 print:p-0">
          {/* Page 1: Title and Executive Summary */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4"><Logo /></div>
            <h1 className="text-4xl font-bold text-primary">AI Maturity Assessment Report</h1>
            <p className="text-xl mt-2 text-muted-foreground">{userInfo.companyName}</p>
            <p className="text-sm mt-1 text-muted-foreground">{new Date().toLocaleDateString()}</p>
          </div>

          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle>Executive Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                This report provides an analysis of {userInfo.companyName}'s AI governance maturity. 
                The overall maturity score is <span className="font-bold text-primary">{overallMaturity.toFixed(1)}%</span>, 
                placing the organization at the <span className="font-bold text-accent">{maturityLevel}</span> level.
              </p>
              <AISummary assessmentResult={assessmentResult} />
            </CardContent>
          </Card>
          
          <div className="page-break" />

          {/* Page 2: Visualizations */}
          <h2 className="text-2xl font-bold mb-6">Maturity Analysis</h2>
          <div className="grid grid-cols-1 gap-8 print:grid-cols-2">
            <Card className="glass-card">
              <CardHeader><CardTitle>Domain Maturity Overview</CardTitle></CardHeader>
              <CardContent><DomainRadarChart data={scores} /></CardContent>
            </Card>
            <Card className="glass-card">
              <CardHeader><CardTitle>Scores by Domain</CardTitle></CardHeader>
              <CardContent><ScoreBarChart data={scores} /></CardContent>
            </Card>
          </div>

          <div className="page-break" />

          {/* Page 3: Recommendations */}
          <h2 className="text-2xl font-bold mb-6">Actionable Recommendations</h2>
          <div className="space-y-6">
            {recommendations.map(rec => (
              <div key={rec.domainId}>
                <h3 className="text-xl font-semibold text-primary mb-2">{rec.domainName}</h3>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  {rec.recommendations.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </Card>
      </div>
    </div>
  );
}
