'use client';

import { useFormContext } from 'react-hook-form';
import type { Question } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Info } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  index: number;
}

export default function QuestionCard({ question, index }: QuestionCardProps) {
  const { control, watch } = useFormContext();
  const score = watch(`answers.${index}.score`);

  const maturityLevels: { [key: number]: string } = {
    1: 'Ad-hoc',
    2: 'Developing',
    3: 'Defined',
    4: 'Managed',
    5: 'Optimized',
  };

  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">{question.questionText}</CardTitle>
        <CardDescription className="flex items-start gap-2 pt-2 text-primary/80">
          <Info className="h-4 w-4 mt-1 shrink-0" />
          <span>{question.guidanceNote}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={control}
          name={`answers.${index}.score`}
          render={({ field: { value, onChange } }) => (
            <FormItem>
              <div className="flex justify-between items-center">
                <FormLabel>Maturity Score</FormLabel>
                <span className="font-bold text-lg text-primary">{value}</span>
              </div>
              <FormControl>
                <Slider
                  min={1}
                  max={5}
                  step={1}
                  value={[value]}
                  onValueChange={(vals) => onChange(vals[0])}
                />
              </FormControl>
               <div className="flex justify-between text-xs text-muted-foreground">
                <span>1 (Ad-hoc)</span>
                <span>3 (Defined)</span>
                <span>5 (Optimized)</span>
              </div>
              <p className="text-center font-medium text-accent pt-1">{maturityLevels[value]}</p>
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name={`answers.${index}.comment`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Context (Optional)</FormLabel>
              <FormControl>
                <Textarea placeholder="Provide any additional comments or evidence links..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
