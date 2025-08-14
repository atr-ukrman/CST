
import React from 'react';
import { UserRole } from '../types';
import { MOCK_STUDENTS } from '../constants';

interface GradesProps {
  role: UserRole;
}

const Grades: React.FC<GradesProps> = ({ role }) => {
  const studentData = MOCK_STUDENTS[0]; // For demo, we use the first student

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-800';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-800';
    if (grade.startsWith('C')) return 'bg-yellow-100 text-yellow-800';
    if (grade.startsWith('D')) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };
  
  return (
    <div className="animate-slide-in-up">
       <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-brand-dark">Gradebook</h1>
            <p className="text-gray-500">Official student grade records.</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
             <span className="font-bold text-blue-600 text-lg">PowerSchool</span>
             <span>Gradebook Integrated</span>
          </div>
      </div>
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
        {role === UserRole.Teacher || role === UserRole.Admin ? (
            <div>
                 <h2 className="text-lg font-semibold text-gray-800 mb-4">Select a Student to View Grades</h2>
                 <select className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary">
                    {MOCK_STUDENTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                 </select>
            </div>
        ) : (
             <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Showing Grades for: <span className="text-brand-primary">{studentData.name}</span>
            </h2>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {studentData.grades.map((gradeInfo, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{gradeInfo.subject}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Mr. Davison</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`px-3 py-1 inline-flex text-sm leading-5 font-bold rounded-full ${getGradeColor(gradeInfo.grade)}`}>
                      {gradeInfo.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {role === UserRole.Teacher && (
             <button className="mt-6 bg-brand-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-300">
                Update Grades
             </button>
        )}
        </div>
      </div>
    </div>
  );
};

export default Grades;
