'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { activityByHour } from '@/lib/mock-data';

const chartConfig = {
  keystrokes: {
    label: 'Keystrokes',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

const ActivityChart = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Keystroke Activity</CardTitle>
        <CardDescription>Total keystrokes recorded per hour for the last 24 hours.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[350px] w-full">
          <BarChart data={activityByHour} accessibilityLayer>
            <XAxis
              dataKey="name"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip
              cursor={false}
              content={<ChartTooltipContent />}
              wrapperStyle={{ outline: 'none' }}
            />
            <Bar
              dataKey="keystrokes"
              fill="var(--color-keystrokes)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default ActivityChart;
