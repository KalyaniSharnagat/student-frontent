'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import CourseCard from '@/components/Courses/CourseCard';
import CourseForm from '@/components/Courses/CourseForm';
import SearchAndFilter from '@/components/Common/SearchAndFilter';
import ConfirmDialog from '@/components/Common/ConfirmDialog';
import { mockCourses } from '@/data/mockData';

export default function CoursesPage() {
  const [courses, setCourses] = useState(mockCourses);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, courseId: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = 
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === '' || course.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleAddCourse = () => {
    setEditingCourse(null);
    setShowForm(true);
  };

  const handleEditCourse = (course) => {
    setEditingCourse(course);
    setShowForm(true);
  };

  const handleDeleteCourse = (id) => {
    setDeleteDialog({ isOpen: true, courseId: id });
  };

  const confirmDelete = () => {
    setCourses(courses.filter(course => course.id !== deleteDialog.courseId));
    setDeleteDialog({ isOpen: false, courseId: null });
  };

  const handleFormSubmit = async (courseData) => {
    if (editingCourse) {
      // Update existing course
      setCourses(courses.map(course =>
        course.id === editingCourse.id
          ? { ...course, ...courseData }
          : course
      ));
    } else {
      // Add new course
      const newCourse = {
        ...courseData,
        id: Date.now().toString(),
      };
      setCourses([...courses, newCourse]);
    }
    setShowForm(false);
    setEditingCourse(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingCourse(null);
  };

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        {/* Header Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-success text-white border-0 mb-4">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h1 className="h2 mb-2 fw-bold">Course Management</h1>
                    <p className="mb-0 opacity-90">Create, manage and organize academic courses</p>
                  </div>
                  <div className="col-md-4 text-end">
                    <button
                      className="btn btn-light btn-lg"
                      onClick={handleAddCourse}
                    >
                      <i className="bi bi-plus-lg me-2"></i>
                      Add New Course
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
          filterOptions={statusOptions}
          selectedFilter={selectedStatus}
          onFilterChange={setSelectedStatus}
          placeholder="Search courses by name, code, or instructor..."
          showAddButton={true}
          addButtonText="Add Course"
          onAddClick={handleAddCourse}
        />

        {/* Statistics */}
        <div className="row mb-4">
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-primary text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-book-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{courses.length}</h4>
                <p className="mb-0">Total Courses</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-success text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-check-circle-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{courses.filter(c => c.status === 'active').length}</h4>
                <p className="mb-0">Active Courses</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-info text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-people-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{courses.reduce((sum, c) => sum + c.enrolledStudents, 0)}</h4>
                <p className="mb-0">Total Enrollments</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-warning text-dark border-0">
              <div className="card-body text-center">
                <i className="bi bi-funnel-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{filteredCourses.length}</h4>
                <p className="mb-0">Filtered Results</p>
              </div>
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="row">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEdit={handleEditCourse}
                onDelete={handleDeleteCourse}
              />
            ))
          ) : (
            <div className="col-12">
              <div className="card shadow border-0">
                <div className="card-body text-center py-5">
                  <i className="bi bi-book display-1 text-muted mb-4"></i>
                  <h4 className="text-muted mb-3">No courses found</h4>
                  <p className="text-muted mb-4">
                    {searchTerm || selectedStatus 
                      ? "Try adjusting your search criteria or filters." 
                      : "Start by creating your first course."
                    }
                  </p>
                  <button
                    className="btn btn-success btn-lg"
                    onClick={handleAddCourse}
                  >
                    <i className="bi bi-plus-lg me-2"></i>
                    Add First Course
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modals */}
        {showForm && (
          <CourseForm
            course={editingCourse}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}

        <ConfirmDialog
          isOpen={deleteDialog.isOpen}
          title="Delete Course"
          message="Are you sure you want to delete this course? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteDialog({ isOpen: false, courseId: null })}
          type="danger"
        />
      </div>
    </>
  );
}