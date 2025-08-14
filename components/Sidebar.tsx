
import React from 'react';
import { UserRole, View, NavItem } from '../types';
import { AcademicCapIcon } from './icons/Icons';

interface SidebarProps {
  role: UserRole;
  activeView: View;
  setActiveView: (view: View) => void;
  navItems: NavItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeView, setActiveView, navItems }) => {
  return (
    <div className="w-64 bg-brand-dark text-white flex flex-col">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <AcademicCapIcon className="h-8 w-8 text-brand-primary" />
        <h1 className="text-2xl font-bold ml-2">Scholara</h1>
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="mb-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  // A bit of a hack to handle the parent view names
                  if (item.name.startsWith("Child's")) {
                     const actualView = item.name.split(" ")[1] as View;
                     setActiveView(actualView === 'Grades' ? 'Grades' : 'Attendance');
                  } else {
                     setActiveView(item.name);
                  }
                }}
                className={`flex items-center py-3 px-4 rounded-lg transition-colors duration-200 ${
                  activeView === item.name || (activeView === 'Grades' && item.name === "Child's Grades") || (activeView === 'Attendance' && item.name === "Child's Attendance")
                    ? 'bg-brand-primary text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="ml-4 font-medium">{item.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-700 text-center text-xs text-gray-400">
        <p>&copy; {new Date().getFullYear()} Scholara Inc.</p>
        <p>All-in-One Education Platform</p>
      </div>
    </div>
  );
};

export default Sidebar;
