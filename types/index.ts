export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  enrollmentDate: string;
  studentId: string;
  grade: string;
  status: 'active' | 'inactive' | 'graduated';
  avatar?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  instructor: string;
  credits: number;
  schedule: string;
  enrolledStudents: number;
  maxCapacity: number;
  status: 'active' | 'inactive';
}

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  grade: string;
  points: number;
  semester: string;
  year: number;
}

export interface Attendance {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface DashboardStats {
  totalStudents: number;
  totalCourses: number;
  averageAttendance: number;
  averageGrade: number;
}