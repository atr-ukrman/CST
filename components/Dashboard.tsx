
import React from 'react';
import { UserRole } from '../types';
import { MOCK_ASSIGNMENTS, MOCK_STUDENTS } from '../constants';
import { AcademicCapIcon, ClipboardListIcon, TableIcon, UserGroupIcon } from './icons/Icons';

interface DashboardProps {
  role: UserRole;
}

const WelcomeBanner: React.FC<{ role: UserRole }> = ({ role }) => {
    const messages: Record<UserRole, {title: string, message: string}> = {
        [UserRole.Student]: { title: "Welcome back, Student!", message: "Here's a quick look at your day. Stay focused and do your best!" },
        [UserRole.Teacher]: { title: "Good morning, Teacher!", message: "Here's your overview for today. Let's make it a great day of learning." },
        [UserRole.Parent]: { title: "Welcome, Parent!", message: "Stay connected with your child's progress at Scholara." },
        [UserRole.Admin]: { title: "Administrator Dashboard", message: "Oversee and manage all school operations from here." },
    };
    return (
        <div className="bg-gradient-to-r from-brand-primary to-indigo-600 text-white p-6 rounded-xl shadow-lg mb-8 animate-fade-in">
            <h1 className="text-2xl font-bold">{messages[role].title}</h1>
            <p className="mt-1 text-indigo-200">{messages[role].message}</p>
        </div>
    );
};

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string, color: string }> = ({ icon, title, value, color }) => (
    <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4 transform hover:scale-105 transition-transform duration-300">
        <div className={`p-3 rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-xl font-bold text-brand-dark">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ role }) => {
    const pendingAssignments = MOCK_ASSIGNMENTS.filter(a => a.status === 'Pending').length;
    const recentGrade = MOCK_STUDENTS[0].grades[0].grade;
    
    const renderStudentDashboard = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard icon={<AcademicCapIcon className="w-6 h-6 text-white"/>} title="Pending Assignments" value={`${pendingAssignments}`} color="bg-yellow-500" />
            <StatCard icon={<TableIcon className="w-6 h-6 text-white"/>} title="Latest Grade" value={recentGrade} color="bg-green-500" />
            <StatCard icon={<ClipboardListIcon className="w-6 h-6 text-white"/>} title="Attendance Rate" value="95%" color="bg-blue-500" />
        </div>
    );

    const renderTeacherDashboard = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard icon={<UserGroupIcon className="w-6 h-6 text-white"/>} title="Total Students" value="28" color="bg-purple-500" />
            <StatCard icon={<ClipboardListIcon className="w-6 h-6 text-white"/>} title="Today's Attendance" value="96%" color="bg-blue-500" />
            <StatCard icon={<AcademicCapIcon className="w-6 h-6 text-white"/>} title="Assignments to Grade" value="12" color="bg-red-500" />
        </div>
    );

    const renderParentDashboard = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <StatCard icon={<AcademicCapIcon className="w-6 h-6 text-white"/>} title="Pending Assignments" value={`${pendingAssignments}`} color="bg-yellow-500" />
            <StatCard icon={<TableIcon className="w-6 h-6 text-white"/>} title="Child's Recent Grade" value={recentGrade} color="bg-green-500" />
            <StatCard icon={<ClipboardListIcon className="w-6 h-6 text-white"/>} title="Child's Attendance" value="95%" color="bg-blue-500" />
        </div>
    );

    const renderAdminDashboard = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={<UserGroupIcon className="w-6 h-6 text-white"/>} title="Total Students" value="350" color="bg-purple-500" />
            <StatCard icon={<UserGroupIcon className="w-6 h-6 text-white"/>} title="Total Teachers" value="30" color="bg-indigo-500" />
            <StatCard icon={<ClipboardListIcon className="w-6 h-6 text-white"/>} title="School Attendance" value="97%" color="bg-blue-500" />
            <StatCard icon={<TableIcon className="w-6 h-6 text-white"/>} title="Open Support Tickets" value="4" color="bg-red-500" />
        </div>
    );

  const getDashboardForRole = () => {
    switch (role) {
      case UserRole.Student: return renderStudentDashboard();
      case UserRole.Teacher: return renderTeacherDashboard();
      case UserRole.Parent: return renderParentDashboard();
      case UserRole.Admin: return renderAdminDashboard();
      default: return null;
    }
  };

  return (
    <div className="animate-slide-in-up">
      <WelcomeBanner role={role} />
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-brand-dark mb-4">Quick Stats</h2>
        {getDashboardForRole()}
      </div>
    </div>
  );
};

export default Dashboard;
