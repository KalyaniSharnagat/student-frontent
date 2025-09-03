'use client';

import { useState } from 'react';
import Navbar from '@/components/Layout/Navbar';
import AttendanceTable from '@/components/Tables/AttendanceTable';
import SearchAndFilter from '@/components/Common/SearchAndFilter';
import ConfirmDialog from '@/components/Common/ConfirmDialog';
import { mockAttendance } from '@/data/mockData';

export default function AttendancePage() {
  const [attendance, setAttendance] = useState(mockAttendance);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, attendanceId: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const statusOptions = [
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' },
  ];

  const filteredAttendance = attendance.filter((record) => {
    const matchesSearch = 
      record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.courseName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === '' || record.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleEditAttendance = (record) => {
    console.log('Edit attendance:', record);
    // Implement edit attendance functionality
  };

  const handleDeleteAttendance = (id) => {
    setDeleteDialog({ isOpen: true, attendanceId: id });
  };

  const confirmDelete = () => {
    setAttendance(attendance.filter(record => record.id !== deleteDialog.attendanceId));
    setDeleteDialog({ isOpen: false, attendanceId: null });
  };

  const calculateStats = () => {
    const totalRecords = attendance.length;
    const presentCount = attendance.filter(a => a.status === 'present').length;
    const absentCount = attendance.filter(a => a.status === 'absent').length;
    const lateCount = attendance.filter(a => a.status === 'late').length;
    const attendanceRate = totalRecords > 0 ? (presentCount / totalRecords) * 100 : 0;

    return { totalRecords, presentCount, absentCount, lateCount, attendanceRate };
  };

  const stats = calculateStats();

  return (
    <>
      <Navbar />
      
      <div className="container-fluid py-4">
        {/* Header Section */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card bg-warning text-dark border-0 mb-4">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h1 className="h2 mb-2 fw-bold">Attendance Management</h1>
                    <p className="mb-0">Track and manage student attendance across all courses</p>
                  </div>
                  <div className="col-md-4 text-end">
                    <button className="btn btn-dark btn-lg">
                      <i className="bi bi-plus-lg me-2"></i>
                      Mark Attendance
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="row mb-4">
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-primary text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-calendar-check-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{stats.totalRecords}</h4>
                <p className="mb-0">Total Records</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-success text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-check-circle-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{stats.presentCount}</h4>
                <p className="mb-0">Present</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-warning text-dark border-0">
              <div className="card-body text-center">
                <i className="bi bi-clock-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{stats.lateCount}</h4>
                <p className="mb-0">Late</p>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-6 mb-3">
            <div className="card bg-danger text-white border-0">
              <div className="card-body text-center">
                <i className="bi bi-x-circle-fill fs-1 mb-2"></i>
                <h4 className="fw-bold">{stats.absentCount}</h4>
                <p className="mb-0">Absent</p>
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
          placeholder="Search by student or course name..."
          showAddButton={true}
          addButtonText="Mark Attendance"
          onAddClick={() => console.log('Mark attendance')}
        />

        {/* Attendance Table */}
        <div className="row">
          <div className="col-12 mb-4">
            <AttendanceTable 
              attendance={filteredAttendance}
              onEditAttendance={handleEditAttendance}
              onDeleteAttendance={handleDeleteAttendance}
            />
          </div>
        </div>

        {/* Analytics */}
        <div className="row">
          <div className="col-lg-6 mb-4">
            <div className="card shadow border-0">
              <div className="card-header bg-white border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-pie-chart me-2 text-primary"></i>
                  Attendance Overview
                </h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-12 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="fw-medium">Overall Attendance Rate</span>
                      <span className="fw-bold text-primary">{stats.attendanceRate.toFixed(1)}%</span>
                    </div>
                    <div className="progress" style={{ height: '10px' }}>
                      <div
                        className="progress-bar bg-primary"
                        style={{ width: `${stats.attendanceRate}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="col-4">
                    <div className="text-center p-3 bg-success bg-opacity-10 rounded">
                      <div className="h4 text-success mb-0">{((stats.presentCount / stats.totalRecords) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">Present</small>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-center p-3 bg-warning bg-opacity-10 rounded">
                      <div className="h4 text-warning mb-0">{((stats.lateCount / stats.totalRecords) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">Late</small>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-center p-3 bg-danger bg-opacity-10 rounded">
                      <div className="h4 text-danger mb-0">{((stats.absentCount / stats.totalRecords) * 100 || 0).toFixed(1)}%</div>
                      <small className="text-muted">Absent</small>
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
                  <i className="bi bi-calendar3 me-2 text-primary"></i>
                  Recent Attendance
                </h5>
              </div>
              <div className="card-body">
                {attendance.slice(0, 6).map((record) => {
                  const statusInfo = {
                    present: { class: 'bg-success', icon: 'bi-check-circle-fill' },
                    absent: { class: 'bg-danger', icon: 'bi-x-circle-fill' },
                    late: { class: 'bg-warning', icon: 'bi-clock-fill' }
                  }[record.status];

                  return (
                    <div key={record.id} className="d-flex align-items-center mb-3">
                      <div className={`rounded-circle p-2 me-3 ${statusInfo.class} text-white`}>
                        <i className={`bi ${statusInfo.icon}`}></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="fw-semibold">{record.studentName}</div>
                        <small className="text-muted">{record.courseName}</small>
                      </div>
                      <div className="text-end">
                        <div className="fw-medium">{new Date(record.date).toLocaleDateString()}</div>
                        <span className={`badge ${statusInfo.class} px-2 py-1`}>
                          {record.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <ConfirmDialog
          isOpen={deleteDialog.isOpen}
          title="Delete Attendance Record"
          message="Are you sure you want to delete this attendance record? This action cannot be undone."
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => setDeleteDialog({ isOpen: false, attendanceId: null })}
          type="danger"
        />
      </div>
    </>
  );
}