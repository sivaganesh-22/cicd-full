
export type UserRole = 'Admin' | 'Student';

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  department: string; // Represents Grade Level for students
  gpa: number;
  joinedDate: string; // YYYY-MM-DD format
  avatarUrl?: string;
}

export type ReportStatus = 'Pending' | 'Sent' | 'Archived';

export interface Report {
    id: string;
    studentName: string;
    gradeLevel: string;
    generatedBy: string;
    date: string; // ISO 8601
    status: ReportStatus;
}

export interface RecentGrade {
    id: string;
    studentName: string;
    teacherName: string;
    subject: string;
    assignment: string;
    grade: string;
}

export interface StudentReport {
    id: string;
    studentId: string;
    reportPeriod: string;
    publishedDate: string;
    overallGrade: string;
}

export type AttendanceStatus = 'Present' | 'Absent';

export interface AttendanceRecord {
    id: string;
    date: string; // YYYY-MM-DD format
    status: AttendanceStatus;
    reason: string;
}

export interface StudentPerformance {
    subject: string;
    averageScore: number;
    topScore: number;
}
