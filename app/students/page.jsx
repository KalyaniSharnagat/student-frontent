'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import StudentCard from '@/components/Students/StudentCard';
import StudentForm from '@/components/Students/StudentForm';
import StudentDetails from '@/components/Students/StudentDetails';
import SearchAndFilter from '@/components/Common/SearchAndFilter';
import ConfirmDialog from '@/components/Common/ConfirmDialog';
import { mockStudents } from '@/data/mockData';

export default function StudentsPage() {
  const [students, setStudents] = useState(mockStudents);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, studentId: null });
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

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setViewingStudent(null);
    setShowForm(true);
  };

  const handleViewDetails = (student) => {
    setViewingStudent(student);
  };

  const handleDeleteStudent = (id) => {
    setDeleteDialog({ isOpen: true, studentId: id });
  };

  const confirmDelete = () => {
    setStudents(students.filter(student => student.id !== deleteDialog.studentId));
    setDeleteDialog({ isOpen: false, studentId: null });
  };

  const handleFormSubmit = async (studentData) => {
    if (editingStudent) {
      // Update existing student
      setStudents(students.map(student =>
        student.id === editingStudent.id
          ? { ...student, ...studentData }
          : student
      ));
    } else {
      // Add new student
      const newStudent = {
        ...studentData,
        id: Date.now().toString(),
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
        {/* Header Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-primary text-white border-0 mb-4">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h1 className="h2 mb-2 fw-bold">Students Management</h1>
                    <p className="mb-0 opacity-90">Manage your student database with complete CRUD operations</p>
                  </div>
                  <div className="col-md-4 text-end">
                    <button
                      className="btn btn-light btn-lg"
                      onClick={handleAddStudent}
                    >
                      <i className="bi bi-person-plus me-2"></i>
                      Add New Student
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterOptions={gradeOptions}
          selectedFilter={selectedGrade}
          onFilterChange={setSelectedGrade}
          placeholder="Search students by name, ID, or email..."
          showAddButton={true}
          addButtonText="Add Student"
          onAddClick={handleAddStudent}
        />

        {/* Statistics */}
        <div className="row mb-4">
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-info text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-people-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{students.length}</h4>
                <p className="mb-0">Total Students</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-success text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-check-circle-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{students.filter(s => s.status === 'active').length}</h4>
                <p className="mb-0">Active Students</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-warning text-dark border-0">
              <div className="card-body text-center">
                <i className="bi bi-mortarboard-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{students.filter(s => s.status === 'graduated').length}</h4>
                <p className="mb-0">Graduated</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-secondary text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-funnel-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{filteredStudents.length}</h4>
                <p className="mb-0">Filtered Results</p>
              </div>
            </div>
          </div>
        </div>

        {/* Students Grid */}
        <div className="row">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onEdit={handleEditStudent}
                onDelete={handleDeleteStudent}
                onViewDetails={handleViewDetails}
              />
            ))
          ) : (
            <div className="col-12">
              <div className="card shadow border-0">
                <div className="card-body text-center py-5">
                  <i className="bi bi-people display-1 text-muted mb-4"></i>
                  <h4 className="text-muted mb-3">No students found</h4>
                  <p className="text-muted mb-4">
                    {searchTerm || selectedGrade 
                      ? "Try adjusting your search criteria or filters." 
                      : "Start by adding your first student to the system."
                    }
                  </p>
                  <button
                    className="btn btn-primary btn-lg"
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

        {/* Modals */}
        {showForm && (
          <StudentForm
            student={editingStudent}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}

        {viewingStudent && (
          <StudentDetails
            student={viewingStudent}
            onClose={() => setViewingStudent(null)}
            onEdit={handleEditStudent}
          />
        )}

        <ConfirmDialog
          isOpen={deleteDialog.isOpen}
          title="Delete Student"
          message="Are you sure you want to delete this student? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteDialog({ isOpen: false, studentId: null })}
          type="danger"
        />
      </div>
    </>
  );
}