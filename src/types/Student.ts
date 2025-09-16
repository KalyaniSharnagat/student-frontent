export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  course: string;
  enrollmentDate: string;
  status: 'Active' | 'Inactive' | 'Graduated';
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}