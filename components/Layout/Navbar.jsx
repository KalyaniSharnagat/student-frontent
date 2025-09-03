'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path) => {
    return pathname === path ? 'nav-link active' : 'nav-link';
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm fixed-top">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold d-flex align-items-center" href="/">
            <i className="bi bi-mortarboard-fill me-2 fs-4"></i>
            <span>EduManage</span>
          </Link>
          
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-expanded={isCollapsed}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${isCollapsed ? 'show' : ''}`}>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className={isActive('/')} href="/">
                  <i className="bi bi-speedometer2 me-1"></i>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive('/students')} href="/students">
                  <i className="bi bi-people me-1"></i>
                  Students
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive('/courses')} href="/courses">
                  <i className="bi bi-book me-1"></i>
                  Courses
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive('/grades')} href="/grades">
                  <i className="bi bi-graph-up me-1"></i>
                  Grades
                </Link>
              </li>
              <li className="nav-item">
                <Link className={isActive('/attendance')} href="/attendance">
                  <i className="bi bi-calendar-check me-1"></i>
                  Attendance
                </Link>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              <div className="dropdown">
                <button
                  className="btn btn-outline-light dropdown-toggle d-flex align-items-center"
                  type="button"
                  id="profileDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-person-circle me-2"></i>
                  Admin
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                  <li>
                    <a className="dropdown-item" href="#profile">
                      <i className="bi bi-person me-2"></i>Profile
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#settings">
                      <i className="bi bi-gear me-2"></i>Settings
                    </a>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <a className="dropdown-item text-danger" href="#logout">
                      <i className="bi bi-box-arrow-right me-2"></i>Logout
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Spacer for fixed navbar */}
      <div style={{ paddingTop: '76px' }}></div>
    </>
  );
}