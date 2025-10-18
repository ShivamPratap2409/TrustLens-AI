'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { domains, questions } from '@/lib/data';
import type { Answer, Question as QuestionType, UserInfo } from '@/lib/types';
import QuestionCard from './question-card';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';

const userInfoSchema = z.object({
  companyName: z.string().min(2, 'Company name is required.'),
  contactEmail: z.string().email('Invalid email address.'),
  phoneNumber: z.string().min(10, 'Invalid phone number.'),
});

const domainSchema = z.object({
  domainId: z.string().min(1, 'Please select a domain.'),
});

const answersSchema = z.object({
  answers: z.array(
    z.object({
      questionId: z.string(),
      score: z.number().min(1).max(5),
      comment: z.string().optional(),
    })
  ),
});

const formSchema = userInfoSchema.merge(domainSchema).merge(answersSchema);

type FormValues = z.infer<typeof formSchema>;

export default function AssessmentForm() {
  const [step, setStep] = useState(1);
  const [selectedDomainId, setSelectedDomainId] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const domainQuestions = selectedDomainId
    ? questions.filter((q) => q.domainId === selectedDomainId)
    : [];

  const methods = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: '',
      contactEmail: '',
      phoneNumber: '',
      domainId: '',
      answers: [],
    },
  });

  const { control, trigger, getValues, watch } = methods;

  watch((value, { name }) => {
    if (name === 'domainId') {
      const newDomainId = value.domainId ?? null;
      if (newDomainId !== selectedDomainId) {
        setSelectedDomainId(newDomainId);
        methods.setValue(
          'answers',
          questions
            .filter((q) => q.domainId === newDomainId)
            .map((q) => ({ questionId: q.id, score: 3, comment: '' }))
        );
      }
    }
  });

  const totalSteps = 2;
  const progress = (step / totalSteps) * 100;

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['companyName', 'contactEmail', 'phoneNumber', 'domainId']);
    }

    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const onSubmit = (data: FormValues) => {
    console.log('Assessment Submitted:', data);
    toast({
      title: 'Assessment Submitted!',
      description: 'Redirecting to your dashboard...',
    });
    // In a real app, you'd save data to Firestore and get a result ID
    router.push('/dashboard');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
        <Progress value={progress} className="mb-8" />

        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-500">
             <h2 className="text-2xl font-semibold text-center">Your Information</h2>
            <p className="text-center text-muted-foreground">First, tell us a bit about your organization and choose a domain to assess.</p>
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
              <FormField
                control={control}
                name="domainId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Select Domain</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a domain..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {domains.map((domain) => (
                          <SelectItem key={domain.id} value={domain.id}>
                            {domain.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <h2 className="text-2xl font-semibold text-center">
              {domains.find(d => d.id === selectedDomainId)?.name} Assessment
            </h2>
            <p className="text-center text-muted-foreground">Rate your maturity for each of the following outcomes on a scale of 1 to 5.</p>
            <div className="space-y-8 pt-4">
              {domainQuestions.map((question, index) => (
                <FormField
                  key={question.id}
                  control={control}
                  name={`answers.${index}`}
                  render={() => <QuestionCard question={question} index={index} />}
                />
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between pt-8">
          {step > 1 && (
            <Button type="button" variant="outline" onClick={prevStep}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
          )}
          <div className="flex-grow" />
          {step < totalSteps && (
            <Button type="button" onClick={nextStep}>
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {step === totalSteps && (
            <Button type="submit" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
              Submit Assessment <Send className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </form>
    </FormProvider>
  );
}
