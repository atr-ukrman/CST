
import React, { useState, useMemo } from 'react';
import { UserRole, View } from './types';
import { NAV_ITEMS, SCHOOL_POLICY } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Attendance from './components/Attendance';
import Assignments from './components/Assignments';
import Grades from './components/Grades';
import Chat from './components/Chat';
import AdminPanel from './components/AdminPanel';
import AIAssistant from './components/AIAssistant';

export default function App() {
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(UserRole.Student);
  const [activeView, setActiveView] = useState<View>('Dashboard');
  const [schoolPolicy, setSchoolPolicy] = useState<string>(SCHOOL_POLICY);

  const handleRoleChange = (role: UserRole) => {
    setCurrentUserRole(role);
    // Reset to dashboard view when role changes
    setActiveView('Dashboard');
  };

  const navigationItems = useMemo(() => NAV_ITEMS[currentUserRole], [currentUserRole]);

  const renderView = () => {
    switch (activeView) {
      case 'Dashboard':
        return <Dashboard role={currentUserRole} />;
      case 'Attendance':
        return <Attendance role={currentUserRole} />;
      case 'Assignments':
        return <Assignments role={currentUserRole} />;
      case 'Grades':
        return <Grades role={currentUserRole} />;
      case 'Chat':
        return <Chat role={currentUserRole} />;
      case 'Admin Panel':
        return <AdminPanel schoolPolicy={schoolPolicy} setSchoolPolicy={setSchoolPolicy} />;
      default:
        return <Dashboard role={currentUserRole} />;
    }
  };

  return (
    <div className="flex h-screen bg-brand-light font-sans text-brand-dark">
      <Sidebar
        role={currentUserRole}
        activeView={activeView}
        setActiveView={setActiveView}
        navItems={navigationItems}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          currentUserRole={currentUserRole}
          onRoleChange={handleRoleChange}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-brand-light p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
      <AIAssistant schoolPolicy={schoolPolicy} navItems={navigationItems}/>
    </div>
  );
}
