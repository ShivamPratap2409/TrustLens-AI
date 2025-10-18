import { ShieldCheck } from 'lucide-react';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <ShieldCheck className="h-6 w-6 text-primary" />
      <h2 className="text-lg font-bold tracking-tight text-foreground">
        TrustLens.ai
      </h2>
    </div>
  );
};

export default Logo;
