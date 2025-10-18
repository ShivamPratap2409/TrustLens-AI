import AssessmentForm from './assessment-form';
import Logo from '@/components/common/logo';
import { Card } from '@/components/ui/card';

export default function AssessmentPage() {
  return (
    <div className="container mx-auto flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <Card className="glass-card p-6 sm:p-8">
          <AssessmentForm />
        </Card>
      </div>
    </div>
  );
}
