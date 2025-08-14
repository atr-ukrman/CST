
import React, { useState, useRef, useEffect } from 'react';
import { UserRole } from '../types';
import { ChevronDownIcon } from './icons/Icons';

interface HeaderProps {
  currentUserRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ currentUserRole, onRoleChange }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const roleDisplayNames: Record<UserRole, string> = {
    [UserRole.Admin]: "Admin",
    [UserRole.Teacher]: "Teacher",
    [UserRole.Student]: "Student",
    [UserRole.Parent]: "Parent",
  };
  
  const roleAvatars: Record<UserRole, string> = {
    [UserRole.Admin]: "👑",
    [UserRole.Teacher]: "🧑‍🏫",
    [UserRole.Student]: "🧑‍🎓",
    [UserRole.Parent]: "👨‍👩‍👧",
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  return (
    <header className="h-20 bg-white shadow-md flex items-center justify-end px-6 lg:px-8">
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center space-x-3 bg-gray-100 hover:bg-gray-200 transition-colors duration-200 py-2 px-4 rounded-full"
        >
          <span className="text-xl">{roleAvatars[currentUserRole]}</span>
          <div className="text-left">
             <span className="font-semibold text-sm text-gray-700">
               {roleDisplayNames[currentUserRole]} View
             </span>
             <p className="text-xs text-gray-500">Switch Role</p>
          </div>
          <ChevronDownIcon className="w-5 h-5 text-gray-500" />
        </button>
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-20 animate-fade-in">
            <div className="py-1">
              {Object.values(UserRole).map((role) => (
                <a
                  key={role}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onRoleChange(role);
                    setDropdownOpen(false);
                  }}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-primary hover:text-white"
                >
                  Login as {roleDisplayNames[role]}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
