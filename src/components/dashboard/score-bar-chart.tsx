'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { DomainScore } from '@/lib/types';
import { ChartTooltipContent } from '../ui/chart';

interface ScoreBarChartProps {
  data: DomainScore[];
}

export default function ScoreBarChart({ data }: ScoreBarChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis
            dataKey="domainName"
            stroke="hsl(var(--border))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => value.substring(0, 3)}
          />
          <YAxis
            stroke="hsl(var(--border))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            content={<ChartTooltipContent indicator="dot" />}
            cursor={{ fill: 'hsl(var(--primary))', fillOpacity: 0.1 }}
          />
          <Bar dataKey="score" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
