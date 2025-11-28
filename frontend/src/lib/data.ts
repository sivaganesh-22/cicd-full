
import { User, Report, RecentGrade, StudentReport, AttendanceRecord, StudentPerformance } from "@/types";
import { PlaceHolderImages } from "./placeholder-images";

const avatar1 = PlaceHolderImages.find(img => img.id === 'avatar-1')?.imageUrl;
const avatar2 = PlaceHolderImages.find(img => img.id === 'avatar-2')?.imageUrl;
const avatar3 = PlaceHolderImages.find(img => img.id === 'avatar-3')?.imageUrl;
const avatar4 = PlaceHolderImages.find(img => img.id === 'avatar-4')?.imageUrl;
const avatar5 = PlaceHolderImages.find(img => img.id === 'avatar-5')?.imageUrl;


export const mockUsers: User[] = [
  {
    uid: 'admin001',
    name: 'Alex Johnson',
    email: 'admin@example.com',
    role: 'Admin',
    department: 'Administration',
    gpa: 0,
    joinedDate: '2022-01-15',
    avatarUrl: avatar1,
  },
  {
    uid: 'student001',
    name: 'Maria Garcia',
    email: 'student@example.com',
    role: 'Student',
    department: 'Grade 10',
    gpa: 3.8,
    joinedDate: '2023-09-01',
    avatarUrl: avatar2,
  },
  {
    uid: 'student002',
    name: 'Peter Jones',
    email: 'peter.jones@example.com',
    role: 'Student',
    department: 'Grade 11',
    gpa: 3.2,
    joinedDate: '2022-09-01',
    avatarUrl: avatar3,
  },
  {
    uid: 'student003',
    name: 'Mary Williams',
    email: 'mary.williams@example.com',
    role: 'Student',
    department: 'Grade 10',
    gpa: 4.0,
    joinedDate: '2023-09-01',
    avatarUrl: avatar4,
  },
];

export const mockReports: Report[] = [
    {
        id: 'report001',
        studentName: 'Peter Jones',
        gradeLevel: 'Grade 11',
        generatedBy: 'Mr. Smith',
        date: '2024-07-15',
        status: 'Sent',
    },
    {
        id: 'report002',
        studentName: 'Mary Williams',
        gradeLevel: 'Grade 10',
        generatedBy: 'Ms. Davis',
        date: '2024-07-28',
        status: 'Pending',
    },
    {
        id: 'report003',
        studentName: 'John Doe',
        gradeLevel: 'Grade 9',
        generatedBy: 'Mr. Smith',
        date: '2024-07-14',
        status: 'Sent',
    },
     {
        id: 'report004',
        studentName: 'Jane Smith',
        gradeLevel: 'Grade 12',
        generatedBy: 'Ms. Wilson',
        date: '2024-06-20',
        status: 'Archived',
    }
];

export const mockRecentGrades: RecentGrade[] = [
    {
        id: 'grade001',
        studentName: 'Maria Garcia',
        teacherName: 'Mr. Smith',
        subject: 'Mathematics',
        assignment: 'Algebra II Homework',
        grade: 'A-',
    },
    {
        id: 'grade002',
        studentName: 'Maria Garcia',
        teacherName: 'Ms. Davis',
        subject: 'History',
        assignment: 'The Cold War Essay',
        grade: 'B+',
    },
    {
        id: 'grade003',
        studentName: 'Peter Jones',
        teacherName: 'Ms. Wilson',
        subject: 'Science',
        assignment: 'Biology Lab Report',
        grade: 'C',
    },
    {
        id: 'grade004',
        studentName: 'Maria Garcia',
        teacherName: 'Ms. Wilson',
        subject: 'Science',
        assignment: 'Chemistry Quiz',
        grade: 'A',
    },
];

export const mockStudentReports: StudentReport[] = [
    {
        id: 'stureport001',
        studentId: 'student001',
        reportPeriod: 'Fall Semester 2023',
        publishedDate: '2024-01-15',
        overallGrade: 'A-',
    },
    {
        id: 'stureport002',
        studentId: 'student001',
        reportPeriod: 'Spring Semester 2024',
        publishedDate: '2024-06-10',
        overallGrade: 'A',
    },
    {
        id: 'stureport003',
        studentId: 'student002',
        reportPeriod: 'Fall Semester 2023',
        publishedDate: '2024-01-15',
        overallGrade: 'C+',
    }
];

export const mockAttendance: AttendanceRecord[] = [
    { id: 'att001', date: '2024-07-25', status: 'Present', reason: ''},
    { id: 'att002', date: '2024-07-24', status: 'Absent', reason: 'Sick leave'},
    { id: 'att003', date: '2024-07-23', status: 'Present', reason: ''},
    { id: 'att004', date: '2024-07-22', status: 'Present', reason: ''},
];

export const mockStudentPerformance: StudentPerformance[] = [
    { subject: 'Math', averageScore: 85, topScore: 98 },
    { subject: 'Science', averageScore: 88, topScore: 100 },
    { subject: 'History', averageScore: 78, topScore: 92 },
    { subject: 'English', averageScore: 82, topScore: 95 },
    { subject: 'Art', averageScore: 91, topScore: 100 },
];
