import { ShieldCheck } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <ShieldCheck className="h-8 w-8 text-primary" />
      <h2 className="text-2xl font-bold tracking-tight text-foreground">
        TrustLens AI
      </h2>
    </div>
  );
};

export default Logo;
