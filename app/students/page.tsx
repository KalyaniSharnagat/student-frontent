'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import StudentCard from '@/components/Students/StudentCard';
import StudentForm from '@/components/Students/StudentForm';
import SearchAndFilter from '@/components/Common/SearchAndFilter';
import { mockStudents } from '@/data/mockData';
import { Student } from '@/types';

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');

  const gradeOptions = [
    { value: '9th', label: '9th Grade' },
    { value: '10th', label: '10th Grade' },
    { value: '11th', label: '11th Grade' },
    { value: '12th', label: '12th Grade' },
  ];

  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesGrade = selectedGrade === '' || student.grade === selectedGrade;
    
    return matchesSearch && matchesGrade;
  });

  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== id));
    }
  };

  const handleFormSubmit = (studentData: Partial<Student>) => {
    if (editingStudent) {
      // Update existing student
      setStudents(students.map(student =>
        student.id === editingStudent.id
          ? { ...student, ...studentData }
          : student
      ));
    } else {
      // Add new student
      const newStudent: Student = {
        ...studentData as Student,
        id: Date.now().toString(),
        status: 'active',
        enrollmentDate: new Date().toISOString().split('T')[0],
      };
      setStudents([...students, newStudent]);
    }
    setShowForm(false);
    setEditingStudent(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="h3 mb-0">Students</h1>
                <p className="text-muted">Manage your student database</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={handleAddStudent}
              >
                <i className="bi bi-person-plus me-2"></i>
                Add New Student
              </button>
            </div>
          </div>
        </div>

        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterOptions={gradeOptions}
          selectedFilter={selectedGrade}
          onFilterChange={setSelectedGrade}
          placeholder="Search students by name, ID, or email..."
        />

        <div className="row">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onEdit={handleEditStudent}
                onDelete={handleDeleteStudent}
              />
            ))
          ) : (
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body text-center py-5">
                  <i className="bi bi-people fs-1 text-muted mb-3"></i>
                  <h5 className="text-muted">No students found</h5>
                  <p className="text-muted">Try adjusting your search criteria or add a new student.</p>
                  <button
                    className="btn btn-primary"
                    onClick={handleAddStudent}
                  >
                    <i className="bi bi-person-plus me-2"></i>
                    Add First Student
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {showForm && (
          <StudentForm
            student={editingStudent || undefined}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}
      </div>
    </>
  );
}