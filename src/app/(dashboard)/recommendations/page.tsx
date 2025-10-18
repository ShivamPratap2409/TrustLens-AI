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
import { Lightbulb } from 'lucide-react';

export default function RecommendationsPage() {
  const { recommendations } = mockAssessmentResult;

  const priorityColors = {
    High: 'bg-red-500/20 text-red-300 border-red-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    Low: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  };
  
  // Assign dummy priorities for visual effect
  const priorities = ['High', 'Medium', 'Low'];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Actionable Recommendations"
        description="Prioritized steps to enhance your AI governance and maturity."
      />
      
      <Accordion type="multiple" defaultValue={recommendations.map(r => r.domainId)} className="w-full space-y-4">
        {recommendations.map((rec) => (
          <Card key={rec.domainId} className="glass-card overflow-hidden">
            <AccordionItem value={rec.domainId} className="border-b-0">
              <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                {rec.domainName}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="space-y-4">
                  {rec.recommendations.map((item, index) => {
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
              </AccordionContent>
            </AccordionItem>
          </Card>
        ))}
      </Accordion>
    </div>
  );
}
