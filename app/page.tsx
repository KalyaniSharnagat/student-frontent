'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Layout/Navbar';
import StatsCard from '@/components/Dashboard/StatsCard';
import RecentActivity from '@/components/Dashboard/RecentActivity';
import { mockStudents, mockCourses } from '@/data/mockData';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCourses: 0,
    averageAttendance: 0,
    averageGrade: 0,
  });

  useEffect(() => {
    // Calculate stats from mock data
    setStats({
      totalStudents: mockStudents.length,
      totalCourses: mockCourses.length,
      averageAttendance: 92.5,
      averageGrade: 3.6,
    });
  }, []);

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        <div className="row mb-4">
          <div className="col-12">
            <h1 className="h3 mb-0">Dashboard</h1>
            <p className="text-muted">Welcome back! Here's what's happening at your school.</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="row">
          <StatsCard
            title="Total Students"
            value={stats.totalStudents}
            icon="bi bi-people-fill"
            bgColor="bg-primary"
            textColor="text-white"
          />
          <StatsCard
            title="Total Courses"
            value={stats.totalCourses}
            icon="bi bi-book-fill"
            bgColor="bg-success"
            textColor="text-white"
          />
          <StatsCard
            title="Avg. Attendance"
            value={`${stats.averageAttendance}%`}
            icon="bi bi-calendar-check-fill"
            bgColor="bg-info"
            textColor="text-white"
          />
          <StatsCard
            title="Avg. Grade"
            value={stats.averageGrade.toFixed(1)}
            icon="bi bi-graph-up"
            bgColor="bg-warning"
            textColor="text-dark"
          />
        </div>

        <div className="row mt-4">
          {/* Recent Students */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-bottom-0">
                <h5 className="card-title mb-0">
                  <i className="bi bi-person-plus me-2 text-primary"></i>
                  Recent Students
                </h5>
              </div>
              <div className="card-body">
                {mockStudents.slice(0, 3).map((student) => (
                  <div key={student.id} className="d-flex align-items-center mb-3">
                    <div className="avatar-circle bg-light text-primary d-flex align-items-center justify-content-center me-3">
                      {student.firstName[0]}{student.lastName[0]}
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-0">{student.firstName} {student.lastName}</h6>
                      <small className="text-muted">{student.grade} • {student.studentId}</small>
                    </div>
                    <span className="badge bg-success">Active</span>
                  </div>
                ))}
                <a href="/students" className="btn btn-outline-primary btn-sm w-100">
                  View All Students
                </a>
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
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-bottom-0">
                <h5 className="card-title mb-0">
                  <i className="bi bi-lightning-charge me-2 text-primary"></i>
                  Quick Actions
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-3">
                    <a href="/students" className="btn btn-outline-primary w-100 py-3">
                      <i className="bi bi-person-plus d-block fs-4 mb-2"></i>
                      Add Student
                    </a>
                  </div>
                  <div className="col-md-3">
                    <a href="/courses" className="btn btn-outline-success w-100 py-3">
                      <i className="bi bi-book-half d-block fs-4 mb-2"></i>
                      Manage Courses
                    </a>
                  </div>
                  <div className="col-md-3">
                    <a href="/grades" className="btn btn-outline-info w-100 py-3">
                      <i className="bi bi-clipboard-data d-block fs-4 mb-2"></i>
                      Record Grades
                    </a>
                  </div>
                  <div className="col-md-3">
                    <a href="/attendance" className="btn btn-outline-warning w-100 py-3">
                      <i className="bi bi-calendar-check d-block fs-4 mb-2"></i>
                      Take Attendance
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}