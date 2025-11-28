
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
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Download, FileText } from 'lucide-react';
import { mockStudentReports } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export default function UserReportsPage() {
  const { user } = useAuth();
  const reports = user ? mockStudentReports.filter(r => r.studentId === user.uid) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">My Reports</h1>
         <Select defaultValue="2024">
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="2024">2023-2024</SelectItem>
                <SelectItem value="2023">2022-2023</SelectItem>
            </SelectContent>
        </Select>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Academic Reports</CardTitle>
          <CardDescription>Your progress reports for the selected academic year.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Period</TableHead>
                <TableHead>Published Date</TableHead>
                <TableHead>Overall Grade</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">
                    You have no reports for this academic year.
                  </TableCell>
                </TableRow>
              ) : (
                reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground"/>
                            <span>{report.reportPeriod}</span>
                        </div>
                    </TableCell>
                    <TableCell>{report.publishedDate}</TableCell>
                    <TableCell>
                      <Badge variant={report.overallGrade.startsWith('A') || report.overallGrade.startsWith('B') ? 'success' : 'secondary'}>
                          {report.overallGrade}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                           <Download className="mr-2 h-4 w-4"/>
                           Download
                        </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
