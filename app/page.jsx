'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Layout/Navbar';
import StatsCard from '@/components/Dashboard/StatsCard';
import RecentActivity from '@/components/Dashboard/RecentActivity';
import { mockStudents, mockCourses, mockGrades, mockAttendance } from '@/data/mockData';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    averageAttendance: 0,
    averageGrade: 0,
  });

  useEffect(() => {
    // Calculate stats from mock data
    const presentCount = mockAttendance.filter(a => a.status === 'present').length;
    const attendanceRate = mockAttendance.length > 0 ? (presentCount / mockAttendance.length) * 100 : 0;
    const avgGrade = mockGrades.length > 0 ? mockGrades.reduce((sum, grade) => sum + grade.points, 0) / mockGrades.length : 0;

    setStats({
      totalStudents: mockStudents.length,
      totalCourses: mockCourses.length,
      averageAttendance: attendanceRate,
      averageGrade: avgGrade,
    });
  }, []);

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        {/* Welcome Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="bg-gradient-primary text-white rounded-4 p-4 mb-4">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h1 className="h2 mb-2 fw-bold">Welcome back, Admin! 👋</h1>
                  <p className="mb-0 opacity-90">Here's what's happening at your school today.</p>
                </div>
                <div className="col-md-4 text-end">
                  <div className="text-white opacity-50">
                    <i className="bi bi-mortarboard display-3"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row mb-5">
          <StatsCard
            title="Total Students"
            value={stats.totalStudents}
            icon="bi bi-people-fill"
            bgColor="bg-primary"
            textColor="text-white"
            trend={{ type: 'up', value: 12 }}
          />
          <StatsCard
            title="Total Courses"
            value={stats.totalCourses}
            icon="bi bi-book-fill"
            bgColor="bg-success"
            textColor="text-white"
            trend={{ type: 'up', value: 8 }}
          />
          <StatsCard
            title="Attendance Rate"
            value={`${stats.averageAttendance.toFixed(1)}%`}
            icon="bi bi-calendar-check-fill"
            bgColor="bg-info"
            textColor="text-white"
            trend={{ type: 'up', value: 3 }}
          />
          <StatsCard
            title="Average GPA"
            value={stats.averageGrade.toFixed(1)}
            icon="bi bi-graph-up"
            bgColor="bg-warning"
            textColor="text-dark"
            trend={{ type: 'down', value: 2 }}
          />
        </div>

        <div className="row">
          {/* Recent Students */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-header bg-white border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-person-plus me-2 text-primary"></i>
                  Recent Students
                </h5>
              </div>
              <div className="card-body">
                {mockStudents.slice(0, 4).map((student, index) => (
                  <div key={student.id} className="d-flex align-items-center mb-3">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3 fw-bold text-primary" 
                         style={{ width: '45px', height: '45px' }}>
                      {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1 fw-semibold">{student.firstName} {student.lastName}</h6>
                      <small className="text-muted">{student.grade} • {student.studentId}</small>
                    </div>
                    <span className="badge bg-success px-3 py-1 rounded-pill">Active</span>
                  </div>
                ))}
                <div className="text-center mt-4">
                  <a href="/students" className="btn btn-outline-primary w-100">
                    <i className="bi bi-arrow-right me-2"></i>
                    View All Students
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="col-lg-6 mb-4">
            <RecentActivity />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card shadow border-0">
              <div className="card-header bg-white border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-lightning-charge me-2 text-primary"></i>
                  Quick Actions
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-4">
                  <div className="col-lg-3 col-md-6">
                    <a href="/students" className="text-decoration-none">
                      <div className="card bg-primary bg-opacity-10 border-0 h-100 hover-lift">
                        <div className="card-body text-center py-4">
                          <i className="bi bi-person-plus display-4 text-primary mb-3"></i>
                          <h6 className="fw-bold text-primary">Add Student</h6>
                          <p className="small text-muted mb-0">Register new students</p>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <a href="/courses" className="text-decoration-none">
                      <div className="card bg-success bg-opacity-10 border-0 h-100 hover-lift">
                        <div className="card-body text-center py-4">
                          <i className="bi bi-book-half display-4 text-success mb-3"></i>
                          <h6 className="fw-bold text-success">Manage Courses</h6>
                          <p className="small text-muted mb-0">Create and edit courses</p>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <a href="/grades" className="text-decoration-none">
                      <div className="card bg-info bg-opacity-10 border-0 h-100 hover-lift">
                        <div className="card-body text-center py-4">
                          <i className="bi bi-clipboard-data display-4 text-info mb-3"></i>
                          <h6 className="fw-bold text-info">Record Grades</h6>
                          <p className="small text-muted mb-0">Manage student grades</p>
                        </div>
                      </div>
                    </a>
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <a href="/attendance" className="text-decoration-none">
                      <div className="card bg-warning bg-opacity-10 border-0 h-100 hover-lift">
                        <div className="card-body text-center py-4">
                          <i className="bi bi-calendar-check display-4 text-warning mb-3"></i>
                          <h6 className="fw-bold text-warning">Take Attendance</h6>
                          <p className="small text-muted mb-0">Mark student attendance</p>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Courses Overview */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card shadow border-0">
              <div className="card-header bg-white border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-book me-2 text-primary"></i>
                  Course Overview
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  {mockCourses.slice(0, 3).map((course) => {
                    const progressPercentage = (course.enrolledStudents / course.maxCapacity) * 100;
                    return (
                      <div key={course.id} className="col-md-4 mb-3">
                        <div className="border rounded-3 p-3 h-100 bg-light">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="fw-bold text-truncate">{course.name}</h6>
                            <span className="badge bg-success">Active</span>
                          </div>
                          <p className="text-muted small mb-2">{course.instructor}</p>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <small className="text-muted">Enrollment</small>
                            <small className="fw-medium">{course.enrolledStudents}/{course.maxCapacity}</small>
                          </div>
                          <div className="progress" style={{ height: '6px' }}>
                            <div
                              className="progress-bar bg-primary"
                              style={{ width: `${progressPercentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="text-center mt-3">
                  <a href="/courses" className="btn btn-outline-primary">
                    <i className="bi bi-arrow-right me-2"></i>
                    View All Courses
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-gradient-primary {
          background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
        }
        .hover-lift {
          transition: transform 0.2s ease-in-out;
        }
        .hover-lift:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </>
  );
}