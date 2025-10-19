'use client';

import { useState, useEffect } from 'react';
import PageHeader from '@/components/common/page-header';
import { mockAssessmentResult } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb, Loader } from 'lucide-react';
import type { AssessmentResult, Recommendation } from '@/lib/types';
import { generateActionableRecommendations } from '@/ai/flows/generate-actionable-recommendations';
import { Skeleton } from '@/components/ui/skeleton';

function RecommendationsSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="glass-card overflow-hidden">
          <div className="p-6">
            <Skeleton className="h-7 w-1/3" />
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function RecommendationsPage() {
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let result: AssessmentResult;
    try {
      const savedResult = localStorage.getItem('latestAssessmentResult');
      result = savedResult ? JSON.parse(savedResult) : mockAssessmentResult;
      setAssessmentResult(result);

      if (result && (!result.recommendations || result.recommendations.length === 0)) {
        generateRecommendations(result);
      } else if (result) {
        setRecommendations(result.recommendations);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Failed to load or process assessment from local storage", error);
      setAssessmentResult(mockAssessmentResult);
      setRecommendations(mockAssessmentResult.recommendations);
      setIsLoading(false);
    }
  }, []);

  const generateRecommendations = async (result: AssessmentResult) => {
    setIsLoading(true);
    const newRecommendations: Recommendation[] = [];
    const domainsToScan = result.scores.filter(score => score.score < 70);

    for (const score of domainsToScan) {
      try {
        const aiResult = await generateActionableRecommendations({
          domainName: score.domainName,
          maturityScore: score.score,
          assessmentResponses: JSON.stringify(result.assessmentResponses),
        });
        newRecommendations.push({
          domainId: score.domainId,
          domainName: score.domainName,
          recommendations: aiResult.recommendations,
        });
      } catch (error) {
        console.error(`Failed to generate recommendations for ${score.domainName}`, error);
        // Add a placeholder if AI fails
        newRecommendations.push({
          domainId: score.domainId,
          domainName: score.domainName,
          recommendations: ["Error generating recommendations. Please try again later."],
        });
      }
    }
    
    setRecommendations(newRecommendations);

    // Update local storage with the new recommendations
    const updatedResult = { ...result, recommendations: newRecommendations };
    localStorage.setItem('latestAssessmentResult', JSON.stringify(updatedResult));
    setAssessmentResult(updatedResult);

    setIsLoading(false);
  };
  
  const priorityColors = {
    High: 'bg-red-500/20 text-red-300 border-red-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    Low: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  };
  
  const priorities = ['High', 'Medium', 'Low'];
  
  const domainsWithRecommendations = assessmentResult?.scores.map(score => {
    const rec = recommendations.find(r => r.domainId === score.domainId);
    return {
      ...score,
      recommendations: rec?.recommendations,
    };
  }) || [];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Actionable Recommendations"
        description="Prioritized steps to enhance your AI governance and maturity."
      />
      
      {isLoading && <RecommendationsSkeleton />}

      {!isLoading && (
         <Accordion type="multiple" defaultValue={recommendations.map(r => r.domainId)} className="w-full space-y-4">
          {domainsWithRecommendations.map((domain) => (
            <Card key={domain.domainId} className="glass-card overflow-hidden">
              <AccordionItem value={domain.domainId} className="border-b-0">
                <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                  <div className="flex items-center gap-4">
                    {domain.domainName}
                    {!domain.recommendations && (
                      <Badge variant="secondary">No urgent recommendations</Badge>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  {domain.recommendations ? (
                    <div className="space-y-4">
                      {domain.recommendations.map((item, index) => {
                         const priority = priorities[index % priorities.length] as keyof typeof priorityColors;
                         return (
                          <Card key={index} className="bg-card/80 border-border/50">
                            <CardHeader className="flex flex-row items-center justify-between p-4">
                              <CardTitle className="text-base font-normal flex items-start gap-3">
                                <Lightbulb className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                                {item}
                              </CardTitle>
                              <Badge variant="outline" className={priorityColors[priority]}>{priority}</Badge>
                            </CardHeader>
                          </Card>
                         )
                        })}
                    </div>
                  ) : (
                    <div className="text-muted-foreground p-4">
                      Your score in this domain is high. No immediate recommendations are suggested.
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Card>
          ))}
        </Accordion>
      )}
    </div>
  );
}
