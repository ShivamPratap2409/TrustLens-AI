'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { domains, questions } from '@/lib/data';
import type { Answer, Question as QuestionType, UserInfo, AssessmentResult } from '@/lib/types';
import QuestionCard from './question-card';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
import { generateActionableRecommendations } from '@/ai/flows/generate-actionable-recommendations';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';

const userInfoSchema = z.object({
  companyName: z.string().min(2, 'Company name is required.'),
  contactEmail: z.string().email('Invalid email address.'),
  phoneNumber: z.string().min(10, 'Invalid phone number.'),
});

const domainSchema = z.object({
  domainIds: z.array(z.string()).min(1, 'Please select at least one domain.'),
});

const answersSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.string(),
      score: z.number().min(1).max(5),
    })
  ),
});

const formSchema = userInfoSchema.merge(domainSchema).merge(answersSchema);

type FormValues = z.infer<typeof formSchema>;

export default function AssessmentForm() {
  const [step, setStep] = useState(1);
  const [selectedDomainIds, setSelectedDomainIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const methods = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: '',
      contactEmail: '',
      phoneNumber: '',
      domainIds: [],
      answers: [],
    },
  });

  const { control, trigger, watch, setValue, getValues } = methods;

  const watchedDomainIds = watch('domainIds');

  useEffect(() => {
    if (JSON.stringify(watchedDomainIds) !== JSON.stringify(selectedDomainIds)) {
      setSelectedDomainIds(watchedDomainIds);
      
      const currentAnswers = getValues('answers');
      const relevantQuestions = questions.filter(q => watchedDomainIds.includes(q.domainId));
      
      const newAnswers = relevantQuestions.map(q => {
        const existingAnswer = currentAnswers.find(a => a.questionId === q.id);
        return existingAnswer || { questionId: q.id, score: 3 };
      });
      
      setValue('answers', newAnswers);
    }
  }, [watchedDomainIds, selectedDomainIds, setValue, getValues]);
  
  const questionsByDomain = selectedDomainIds.map(domainId => {
    const domain = domains.find(d => d.id === domainId);
    return {
      domainId: domainId,
      domainName: domain?.name,
      questions: questions.filter(q => q.domainId === domainId)
    };
  }).filter(group => group.questions.length > 0);
  
  const totalSteps = 2;
  const progress = (step / totalSteps) * 100;

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['companyName', 'contactEmail', 'phoneNumber', 'domainIds']);
    }

    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const calculateResults = async (data: FormValues) => {
    const assessedDomains = domains.filter(d => data.domainIds.includes(d.id));

    const scores = assessedDomains.map(domain => {
      const domainQuestions = questions.filter(q => q.domainId === domain.id);
      const domainAnswers = data.answers.filter(ans => domainQuestions.some(q => q.id === ans.questionId));
      
      let totalScore = 0;
      
      domainQuestions.forEach(q => {
        const answer = domainAnswers.find(a => a.questionId === q.id);
        const score = answer ? answer.score : 0; 
        totalScore += ((score -1) / 4) * 100; // Scale 1-5 to 0-100
      });
      
      const averageScore = domainQuestions.length > 0 ? totalScore / domainQuestions.length : 0;
      
      return {
        domainId: domain.id,
        domainName: domain.name,
        score: averageScore,
      };
    });

    const overallMaturity = scores.length > 0 ? scores.reduce((acc, s) => acc + s.score, 0) / scores.length : 0;

    let maturityLevel: AssessmentResult['maturityLevel'] = 'Ad-hoc';
    if (overallMaturity > 80) maturityLevel = 'Optimized';
    else if (overallMaturity > 60) maturityLevel = 'Managed';
    else if (overallMaturity > 40) maturityLevel = 'Defined';
    else if (overallMaturity > 20) maturityLevel = 'Developing';

    const recommendations = [];
    for (const score of scores) {
        if (score.score < 70) {
            try {
                const aiResult = await generateActionableRecommendations({
                    domainName: score.domainName,
                    maturityScore: score.score,
                    assessmentResponses: JSON.stringify(data.answers),
                });
                recommendations.push({
                    domainId: score.domainId,
                    domainName: score.domainName,
                    recommendations: aiResult.recommendations,
                });
            } catch (error) {
                console.error(`Failed to generate recommendations for ${score.domainName}`, error);
            }
        }
    }

    return { scores, overallMaturity, maturityLevel, recommendations };
  };

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    toast({
        title: 'Analyzing your results...',
        description: 'This may take a moment. Please wait.',
    });

    try {
      const { scores, overallMaturity, maturityLevel, recommendations } = await calculateResults(data);
      
      const finalResult: AssessmentResult = {
        id: `res_${Date.now()}`,
        userInfo: {
          companyName: data.companyName,
          contactEmail: data.contactEmail,
          phoneNumber: data.phoneNumber,
        },
        scores,
        overallMaturity,
        maturityLevel,
        recommendations,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem('latestAssessmentResult', JSON.stringify(finalResult));
      
      console.log('Assessment Submitted:', finalResult);
      toast({
        title: 'Assessment Submitted!',
        description: 'Redirecting to your dashboard...',
      });
      router.push('/dashboard');
    } catch (error) {
        console.error('Failed to process assessment:', error);
        toast({
            variant: 'destructive',
            title: 'An error occurred',
            description: 'Could not process your assessment. Please try again.',
        });
        setIsSubmitting(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
        <Progress value={progress} className="mb-8" />

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-500">
             <h2 className="text-2xl font-semibold text-center">Your Information</h2>
            <p className="text-center text-muted-foreground">First, tell us a bit about your organization.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <FormField
                control={control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Acme Corporation" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name="contactEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@company.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input placeholder="(123) 456-7890" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <div className="pt-6">
                <FormField
                    control={control}
                    name="domainIds"
                    render={() => (
                        <FormItem>
                            <div className="mb-4">
                                <FormLabel className="text-base">Select Domains to Assess</FormLabel>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {domains.map((item) => (
                                <FormField
                                key={item.id}
                                control={control}
                                name="domainIds"
                                render={({ field }) => {
                                    return (
                                    <FormItem
                                        key={item.id}
                                        className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                        <FormControl>
                                        <Checkbox
                                            checked={field.value?.includes(item.id)}
                                            onCheckedChange={(checked) => {
                                            return checked
                                                ? field.onChange([...field.value, item.id])
                                                : field.onChange(
                                                    field.value?.filter(
                                                    (value) => value !== item.id
                                                    )
                                                )
                                            }}
                                        />
                                        </FormControl>
                                        <FormLabel className="font-normal">
                                        {item.name}
                                        </FormLabel>
                                    </FormItem>
                                    )
                                }}
                                />
                            ))}
                            </div>
                            <FormMessage className="pt-2" />
                        </FormItem>
                    )}
                    />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-12 animate-in fade-in duration-500">
            {questionsByDomain.map(({domainId, domainName, questions: domainQs}) => {
                 // Find the starting index for this domain's questions
                const questionStartIndex = questions.filter(q => selectedDomainIds.indexOf(q.domainId) < selectedDomainIds.indexOf(domainId)).length;

                return (
                    <div key={domainId}>
                        <h2 className="text-2xl font-semibold text-center mb-4">
                            {domainName} Assessment
                        </h2>
                        <p className="text-center text-muted-foreground mb-8">Rate your maturity for each of the following outcomes on a scale of 1 to 5.</p>
                        <div className="space-y-8">
                        {domainQs.map((question, index) => {
                            const overallIndex = questionStartIndex + index;
                            return (
                                <FormField
                                    key={question.id}
                                    control={control}
                                    name={`answers.${overallIndex}`}
                                    render={() => (
                                        <QuestionCard 
                                            question={question}
                                            index={overallIndex} 
                                        />
                                    )}
                                />
                            )
                        })}
                        </div>
                    </div>
                )
            })}
          </div>
        )}

        <div className="flex justify-between pt-8">
          {step > 1 && (
            <Button type="button" variant="outline" onClick={prevStep} disabled={isSubmitting}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
          )}
          <div className="flex-grow" />
          {step < totalSteps && (
            <Button type="button" onClick={nextStep} disabled={selectedDomainIds.length === 0}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {step === totalSteps && (
            <Button type="submit" className="bg-gradient-to-r from-primary to-accent text-primary-foreground" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Assessment'} <Send className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
