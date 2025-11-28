
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHeader,
  TableHead,
} from '@/components/ui/table';
import { Book, CheckCircle, Clock, Loader2, ArrowRight } from 'lucide-react';
import { mockRecentGrades } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function UserDashboardPage() {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="flex h-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
    }

    if (!user) {
        return <div className="text-center">Could not load user data. Please try again.</div>;
    }

    const userGrades = mockRecentGrades.filter(g => g.studentName === user.name);
    const overallGPA = 3.8;
    const attendance = 98;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name.split(' ')[0]}!</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="col-span-2 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall GPA</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{overallGPA.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Up from 3.6 last term</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendance}%</div>
            <Progress value={attendance} className="mt-2 h-2" />
          </CardContent>
        </Card>
         <Card>
           <CardHeader className="pb-2">
            <CardTitle className="text-lg">Upcoming Due</CardTitle>
            <CardDescription className="text-sm">Math Assignment</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">View Details</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6">
        <Card>
            <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Grades</CardTitle>
                    <CardDescription>Your latest graded assignments.</CardDescription>
                </div>
                <Button asChild size="sm" className="ml-auto gap-1">
                    <Link href="/employee-dashboard/leaves">
                        View All
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead>Assignment</TableHead>
                            <TableHead className="text-right">Grade</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                         {userGrades.slice(0, 4).map(grade => (
                             <TableRow key={grade.id}>
                                <TableCell className="font-medium">{grade.subject}</TableCell>
                                <TableCell>
                                    <p className="text-sm text-muted-foreground">{grade.assignment}</p>
                                </TableCell>
                                <TableCell className={cn("text-right font-semibold", grade.grade.startsWith('A') ? 'text-green-500' : 'text-foreground')}>
                                    {grade.grade}
                                </TableCell>
                            </TableRow>
                         ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
