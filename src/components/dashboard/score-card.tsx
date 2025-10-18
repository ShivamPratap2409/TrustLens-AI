import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface ScoreCardProps {
  title: string;
  value: string | number;
  description?: string;
}

const ScoreCard = ({ title, value, description }: ScoreCardProps) => {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-primary">{value}</div>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </CardContent>
    </Card>
  );
};

export default ScoreCard;
