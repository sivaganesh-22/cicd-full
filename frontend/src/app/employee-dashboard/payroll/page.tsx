
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';
import { mockAttendance } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';

export default function UserAttendancePage() {
    const { user } = useAuth();
    // In a real app, attendance would be associated with the user.
    const userAttendance = user ? mockAttendance : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-bold tracking-tight">My Attendance</h1>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
            <CardHeader>
            <CardTitle>Attendance Log</CardTitle>
            <CardDescription>Your attendance record for the current month.</CardDescription>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reason</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {userAttendance.map((record) => (
                    <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.date}</TableCell>
                    <TableCell>
                        <Badge variant={record.status === 'Present' ? 'success' : 'destructive'}>
                            {record.status === 'Present' ? <Check className="mr-1 h-3 w-3"/> : <X className="mr-1 h-3 w-3"/>}
                            {record.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        {record.reason}
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>
        <Card>
             <CardHeader>
                <CardTitle>Calendar</CardTitle>
                <CardDescription>Green indicates presence, red indicates absence.</CardDescription>
             </CardHeader>
             <CardContent>
                <Calendar
                    mode="multiple"
                    selected={[new Date(2024, 6, 22), new Date(2024, 6, 23), new Date(2024, 6, 24), new Date(2024, 6, 25)]}
                    modifiers={{
                        present: [new Date(2024, 6, 22), new Date(2024, 6, 23), new Date(2024, 6, 25)],
                        absent: [new Date(2024, 6, 24)]
                    }}
                    modifiersClassNames={{
                        present: 'bg-green-200 text-green-800',
                        absent: 'bg-red-200 text-red-800',
                    }}
                    className="rounded-md border"
                />
                 <Button className="w-full mt-4">Request Absence</Button>
             </CardContent>
        </Card>
      </div>
    </div>
  );
}
