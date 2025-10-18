'use client';

import {
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { DomainScore } from '@/lib/types';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface DomainRadarChartProps {
  data: DomainScore[];
}

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function DomainRadarChart({ data }: DomainRadarChartProps) {
  return (
    <div className="h-80 w-full">
      <ChartContainer config={chartConfig}>
        <ResponsiveContainer>
          <RadarChart data={data} outerRadius="80%">
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="domainName" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="hsl(var(--border))" />
            <Radar
              name="Maturity"
              dataKey="score"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.4}
            />
            <Tooltip
              content={<ChartTooltipContent indicator="dot" />}
              cursor={{ fill: 'hsl(var(--primary))', fillOpacity: 0.1 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
