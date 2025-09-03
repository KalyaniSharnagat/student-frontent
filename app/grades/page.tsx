'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import GradesTable from '@/components/Tables/GradesTable';
import { mockGrades, mockStudents } from '@/data/mockData';

export default function GradesPage() {
  const [grades] = useState(mockGrades);

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h1 className="h3 mb-0">Grades</h1>
                <p className="text-muted">Track student academic performance</p>
              </div>
              <button className="btn btn-primary">
                <i className="bi bi-plus-lg me-2"></i>
                Add New Grade
              </button>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <GradesTable grades={grades} />
          </div>
        </div>

        {/* Grade Statistics */}
        <div className="row mt-4">
          <div className="col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-bottom-0">
                <h5 className="card-title mb-0">
                  <i className="bi bi-bar-chart me-2 text-primary"></i>
                  Grade Distribution
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-6">
                    <div className="text-center">
                      <div className="h4 text-success mb-0">67%</div>
                      <small className="text-muted">A Grades</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center">
                      <div className="h4 text-info mb-0">33%</div>
                      <small className="text-muted">B Grades</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-bottom-0">
                <h5 className="card-title mb-0">
                  <i className="bi bi-trophy me-2 text-primary"></i>
                  Top Performers
                </h5>
              </div>
              <div className="card-body">
                {mockStudents.slice(0, 3).map((student, index) => (
                  <div key={student.id} className="d-flex align-items-center mb-2">
                    <span className={`badge ${index === 0 ? 'bg-warning' : index === 1 ? 'bg-secondary' : 'bg-success'} me-3`}>
                      #{index + 1}
                    </span>
                    <div className="flex-grow-1">
                      <div className="fw-medium">{student.firstName} {student.lastName}</div>
                    </div>
                    <div className="text-end">
                      <div className="fw-bold text-success">
                        {(4.0 - index * 0.3).toFixed(1)} GPA
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}