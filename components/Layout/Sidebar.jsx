'use client';

import { Nav } from 'react-bootstrap';
import { usePathname } from 'next/navigation';

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: '📊 Dashboard', icon: '📊' },
    { href: '/students', label: '👥 Students', icon: '👥' },
    { href: '/courses', label: '📚 Courses', icon: '📚' },
    { href: '/grades', label: '📝 Grades', icon: '📝' },
    { href: '/attendance', label: '✅ Attendance', icon: '✅' }
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 999 }}
          onClick={onClose}
        />
      )}
      
      <div className={`sidebar position-fixed position-lg-sticky top-0 start-0 ${isOpen ? 'show' : ''}`}>
        <div className="p-4">
          <h4 className="text-white mb-4 d-lg-none">📚 StudyFlow</h4>
          <Nav className="flex-column">
            {navItems.map((item) => (
              <Nav.Link
                key={item.href}
                href={item.href}
                className={`text-white py-3 px-3 mb-1 ${
                  pathname === item.href ? 'active' : ''
                }`}
                onClick={() => window.innerWidth < 992 && onClose()}
              >
                <span className="me-3">{item.icon}</span>
                {item.label.replace(/^[\w\s]+ /, '')}
              </Nav.Link>
            ))}
          </Nav>
        </div>
      </div>
    </>
  );
}