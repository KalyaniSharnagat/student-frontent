'use client';

import { useState } from 'react';

export default function Navbar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="/">
          <i className="bi bi-mortarboard-fill me-2"></i>
          EduManage
        </a>
        
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          aria-expanded={isCollapsed}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isCollapsed ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="/">Dashboard</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/students">Students</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/courses">Courses</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/grades">Grades</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/attendance">Attendance</a>
            </li>
          </ul>
          
          <div className="d-flex align-items-center">
            <div className="dropdown">
              <button
                className="btn btn-outline-light dropdown-toggle"
                type="button"
                id="profileDropdown"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-person-circle me-2"></i>
                Admin
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="/profile">Profile</a></li>
                <li><a className="dropdown-item" href="/settings">Settings</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="/logout">Logout</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}