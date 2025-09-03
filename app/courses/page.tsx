'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import CourseCard from '@/components/Courses/CourseCard';
import SearchAndFilter from '@/components/Common/SearchAndFilter';
import { mockCourses } from '@/data/mockData';
import { Course } from '@/types';

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>(mockCourses);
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

  const handleEditCourse = (course: Course) => {
    // Implementation for editing course
    console.log('Edit course:', course);
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter(course => course.id !== id));
    }
  };

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="h3 mb-0">Courses</h1>
                <p className="text-muted">Manage courses and curriculum</p>
              </div>
              <button className="btn btn-primary">
                <i className="bi bi-plus-lg me-2"></i>
                Add New Course
              </button>
            </div>
          </div>
        </div>

        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          filterOptions={statusOptions}
          selectedFilter={selectedStatus}
          onFilterChange={setSelectedStatus}
          placeholder="Search courses by name, code, or instructor..."
        />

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
              <div className="card shadow-sm border-0">
                <div className="card-body text-center py-5">
                  <i className="bi bi-book fs-1 text-muted mb-3"></i>
                  <h5 className="text-muted">No courses found</h5>
                  <p className="text-muted">Try adjusting your search criteria or add a new course.</p>
                  <button className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2"></i>
                    Add First Course
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}