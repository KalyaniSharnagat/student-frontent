'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import GradesTable from '@/components/Tables/GradesTable';
import SearchAndFilter from '@/components/Common/SearchAndFilter';
import ConfirmDialog from '@/components/Common/ConfirmDialog';
import { mockGrades, mockStudents } from '@/data/mockData';

export default function GradesPage() {
  const [grades, setGrades] = useState(mockGrades);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, gradeId: null });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGrades = grades.filter((grade) => {
    return grade.courseName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleEditGrade = (grade) => {
    console.log('Edit grade:', grade);
    // Implement edit grade functionality
  };

  const handleDeleteGrade = (id) => {
    setDeleteDialog({ isOpen: true, gradeId: id });
  };

  const confirmDelete = () => {
    setGrades(grades.filter(grade => grade.id !== deleteDialog.gradeId));
    setDeleteDialog({ isOpen: false, gradeId: null });
  };

  const calculateStats = () => {
    const totalGrades = grades.length;
    const avgGPA = totalGrades > 0 ? grades.reduce((sum, grade) => sum + grade.points, 0) / totalGrades : 0;
    const gradeDistribution = {
      A: grades.filter(g => g.grade.startsWith('A')).length,
      B: grades.filter(g => g.grade.startsWith('B')).length,
      C: grades.filter(g => g.grade.startsWith('C')).length,
      D: grades.filter(g => g.grade.startsWith('D')).length,
      F: grades.filter(g => g.grade.startsWith('F')).length,
    };

    return { totalGrades, avgGPA, gradeDistribution };
  };

  const stats = calculateStats();

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        {/* Header Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-info text-white border-0 mb-4">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h1 className="h2 mb-2 fw-bold">Grades Management</h1>
                    <p className="mb-0 opacity-90">Track and manage student academic performance</p>
                  </div>
                  <div className="col-md-4 text-end">
                    <button className="btn btn-light btn-lg">
                      <i className="bi bi-plus-lg me-2"></i>
                      Add New Grade
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="row mb-4">
          <div className="col-xl-2 col-lg-4 col-md-6 mb-3">
            <div className="card bg-primary text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-graph-up fs-1 mb-2"></i>
                <h4 className="fw-bold">{stats.totalGrades}</h4>
                <p className="mb-0">Total Grades</p>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 mb-3">
            <div className="card bg-success text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-trophy-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{stats.avgGPA.toFixed(2)}</h4>
                <p className="mb-0">Avg GPA</p>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 mb-3">
            <div className="card bg-success bg-opacity-75 text-white border-0">
              <div className="card-body text-center">
                <h4 className="fw-bold">{stats.gradeDistribution.A}</h4>
                <p className="mb-0">A Grades</p>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 mb-3">
            <div className="card bg-info text-white border-0">
              <div className="card-body text-center">
                <h4 className="fw-bold">{stats.gradeDistribution.B}</h4>
                <p className="mb-0">B Grades</p>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 mb-3">
            <div className="card bg-warning text-dark border-0">
              <div className="card-body text-center">
                <h4 className="fw-bold">{stats.gradeDistribution.C}</h4>
                <p className="mb-0">C Grades</p>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-4 col-md-6 mb-3">
            <div className="card bg-danger text-white border-0">
              <div className="card-body text-center">
                <h4 className="fw-bold">{stats.gradeDistribution.D + stats.gradeDistribution.F}</h4>
                <p className="mb-0">D/F Grades</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          placeholder="Search grades by course name..."
          showAddButton={true}
          addButtonText="Add Grade"
          onAddClick={() => console.log('Add grade')}
        />

        {/* Grades Table */}
        <div className="row">
          <div className="col-12 mb-4">
            <GradesTable 
              grades={filteredGrades}
              onEditGrade={handleEditGrade}
              onDeleteGrade={handleDeleteGrade}
            />
          </div>
        </div>

        {/* Grade Analysis */}
        <div className="row">
          <div className="col-lg-6 mb-4">
            <div className="card shadow border-0">
              <div className="card-header bg-white border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-bar-chart me-2 text-primary"></i>
                  Grade Distribution
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-6">
                    <div className="text-center p-3 bg-success bg-opacity-10 rounded">
                      <div className="h3 text-success mb-0">{((stats.gradeDistribution.A / stats.totalGrades) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">A Grades</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center p-3 bg-info bg-opacity-10 rounded">
                      <div className="h3 text-info mb-0">{((stats.gradeDistribution.B / stats.totalGrades) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">B Grades</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center p-3 bg-warning bg-opacity-10 rounded">
                      <div className="h3 text-warning mb-0">{((stats.gradeDistribution.C / stats.totalGrades) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">C Grades</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center p-3 bg-danger bg-opacity-10 rounded">
                      <div className="h3 text-danger mb-0">{(((stats.gradeDistribution.D + stats.gradeDistribution.F) / stats.totalGrades) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">D/F Grades</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mb-4">
            <div className="card shadow border-0">
              <div className="card-header bg-white border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-trophy me-2 text-primary"></i>
                  Top Performers
                </h5>
              </div>
              <div className="card-body">
                {mockStudents.slice(0, 5).map((student, index) => (
                  <div key={student.id} className="d-flex align-items-center mb-3">
                    <span className={`badge ${index === 0 ? 'bg-warning' : index === 1 ? 'bg-secondary' : 'bg-success'} me-3 p-2`}>
                      #{index + 1}
                    </span>
                    <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3 fw-bold text-primary" 
                         style={{ width: '35px', height: '35px' }}>
                      {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                    </div>
                    <div className="flex-grow-1">
                      <div className="fw-semibold">{student.firstName} {student.lastName}</div>
                      <small className="text-muted">{student.studentId}</small>
                    </div>
                    <div className="text-end">
                      <div className="fw-bold text-success">
                        {(4.0 - index * 0.2).toFixed(1)} GPA
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ConfirmDialog
          isOpen={deleteDialog.isOpen}
          title="Delete Grade"
          message="Are you sure you want to delete this grade record? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteDialog({ isOpen: false, gradeId: null })}
          type="danger"
        />
      </div>
    </>
  );
}