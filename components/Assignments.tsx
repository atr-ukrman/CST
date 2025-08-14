
import React from 'react';
import { UserRole, Assignment } from '../types';
import { MOCK_ASSIGNMENTS } from '../constants';
import { AcademicCapIcon } from './icons/Icons';

interface AssignmentsProps {
  role: UserRole;
}

const Assignments: React.FC<AssignmentsProps> = ({ role }) => {
  const getStatusColor = (status: Assignment['status']) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Late': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="animate-slide-in-up">
      <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brand-dark">Assignments</h1>
            <p className="text-gray-500">View upcoming and past assignments.</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
             <img src="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" alt="Google Classroom" className="h-6" />
             <span>Classroom Integrated</span>
          </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
        <ul className="space-y-4">
          {MOCK_ASSIGNMENTS.map((assignment) => (
            <li key={assignment.id} className="p-4 border border-gray-200 rounded-lg flex flex-col md:flex-row md:items-center justify-between hover:shadow-md hover:border-brand-primary transition-all duration-200">
              <div className="flex items-center mb-3 md:mb-0">
                 <div className="p-3 bg-indigo-100 rounded-full mr-4">
                   <AcademicCapIcon className="w-6 h-6 text-brand-primary"/>
                 </div>
                 <div>
                    <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                    <p className="text-sm text-gray-500">{assignment.course}</p>
                 </div>
              </div>
              <div className="flex items-center justify-between md:justify-end md:space-x-8">
                <div className="text-sm text-center">
                    <p className="text-gray-500">Due Date</p>
                    <p className="font-medium text-gray-700">{assignment.dueDate}</p>
                </div>
                <div className="text-sm text-center">
                   <p className="text-gray-500">Status</p>
                   <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(assignment.status)}`}>
                        {assignment.status}
                    </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        {role === UserRole.Teacher && (
             <button className="mt-6 bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-300">
                Create New Assignment
             </button>
        )}
      </div>
    </div>
  );
};

export default Assignments;
