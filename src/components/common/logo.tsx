import { ShieldCheck } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <ShieldCheck className="h-7 w-7 text-primary" />
      <h2 className="text-xl font-bold tracking-tight text-foreground">
        TrustLens AI
      </h2>
    </div>
  );
};

export default Logo;
