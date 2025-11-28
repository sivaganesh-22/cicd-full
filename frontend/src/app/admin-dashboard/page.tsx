
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Users, BookOpen, UserCheck, UserX } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Area, CartesianGrid, XAxis, AreaChart as RechartsAreaChart } from 'recharts';
import { useEffect, useState } from 'react';
import { mockRecentGrades } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const chartConfig = {
  averageGrade: {
    label: 'Avg. Grade',
    color: 'hsl(var(--primary))',
  },
};

export default function AdminDashboardPage() {
  const [chartData, setChartData] = useState<Array<{ month: string; averageGrade: number }>>([]);
  
  useEffect(() => {
    // Generate chart data on the client side to avoid hydration errors
    const data = [
      { month: 'Jan', averageGrade: 82 },
      { month: 'Feb', averageGrade: 85 },
      { month: 'Mar', averageGrade: 81 },
      { month: 'Apr', averageGrade: 88 },
      { month: 'May', averageGrade: 90 },
      { month: 'Jun', averageGrade: 92 },
    ];
    setChartData(data);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">School Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,254</div>
            <p className="text-xs text-muted-foreground">+32 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96.3%</div>
            <p className="text-xs text-muted-foreground">+1.2% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average GPA</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.42</div>
            <p className="text-xs text-muted-foreground">Across all grade levels</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reports Generated</CardTitle>
            <UserX className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">482</div>
            <p className="text-xs text-muted-foreground">For the current term</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Overall Performance</CardTitle>
            <CardDescription>Average grade trend over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <RechartsAreaChart accessibilityLayer data={chartData}>
                <CartesianGrid vertical={false} stroke="hsl(var(--border) / 0.5)" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                 <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="line" />}
                />
                <Area
                  dataKey="averageGrade"
                  type="natural"
                  fill="var(--color-averageGrade)"
                  fillOpacity={0.4}
                  stroke="var(--color-averageGrade)"
                />
              </RechartsAreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest grades and reports submitted.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <ul className="space-y-4">
              {mockRecentGrades.map((grade) => (
                <li key={grade.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{grade.studentName}</p>
                    <p className="text-sm text-muted-foreground">{grade.subject} - Graded by {grade.teacherName}</p>
                  </div>
                  <div className="font-bold text-lg">{grade.grade}</div>
                </li>
              ))}
            </ul>
             <Button asChild variant="outline">
              <Link href="/admin-dashboard/payroll">View All Reports</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
