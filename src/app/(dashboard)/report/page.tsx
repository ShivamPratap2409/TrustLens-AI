import PageHeader from '@/components/common/page-header';
import { mockAssessmentResult } from '@/lib/data';
import { suggestPdfReportContent } from '@/ai/flows/suggest-pdf-report-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DomainRadarChart from '@/components/dashboard/domain-radar-chart';
import ScoreBarChart from '@/components/dashboard/score-bar-chart';
import { Separator } from '@/components/ui/separator';
import ReportClient from './report-client';
import Logo from '@/components/common/logo';

export default async function ReportPage() {
  const { userInfo, scores, recommendations, overallMaturity, maturityLevel } = mockAssessmentResult;

  // Prepare data for GenAI flow
  const domainScores = scores.reduce((acc, score) => {
    acc[score.domainName] = score.score;
    return acc;
  }, {} as Record<string, number>);

  const recommendationMap = recommendations.reduce((acc, rec) => {
    acc[rec.domainName] = rec.recommendations;
    return acc;
  }, {} as Record<string, string[]>);

  const { suggestedSections } = await suggestPdfReportContent({
    clientName: userInfo.companyName,
    domainScores,
    recommendations: recommendationMap,
  });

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
              {suggestedSections.map((section, index) => (
                <p key={index}>{section}</p>
              ))}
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
