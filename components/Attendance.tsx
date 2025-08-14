
import React, { useState } from 'react';
import { UserRole, Student } from '../types';
import { MOCK_STUDENTS } from '../constants';

interface AttendanceProps {
  role: UserRole;
}

const Attendance: React.FC<AttendanceProps> = ({ role }) => {
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);

  const handleStatusChange = (studentId: number, status: 'Present' | 'Absent' | 'Late') => {
    // This is a mock update. In a real app, this would be a PATCH request to a server.
    console.log(`Setting student ${studentId} to ${status}`);
    // This is just a placeholder and won't actually update the state for this simulation
  };

  const isTeacher = role === UserRole.Teacher || role === UserRole.Admin;

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg animate-slide-in-up">
      <h1 className="text-2xl font-bold text-brand-dark mb-2">
        {isTeacher ? 'Class Attendance' : 'My Attendance Record'}
      </h1>
      <p className="text-gray-500 mb-6">
        {isTeacher ? `Mark attendance for today, ${new Date().toLocaleDateString()}.` : 'Here is a summary of your attendance.'}
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{isTeacher ? 'Status for Today' : 'Last Recorded Status'}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {(isTeacher ? students : students.slice(0, 1)).map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">{student.name}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {isTeacher ? (
                    <div className="flex space-x-2">
                      <button onClick={() => handleStatusChange(student.id, 'Present')} className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 hover:bg-green-200">Present</button>
                      <button onClick={() => handleStatusChange(student.id, 'Absent')} className="px-3 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 hover:bg-red-200">Absent</button>
                      <button onClick={() => handleStatusChange(student.id, 'Late')} className="px-3 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Late</button>
                    </div>
                  ) : (
                     <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          student.attendance[student.attendance.length-1].status === 'Present' ? 'bg-green-100 text-green-800' :
                          student.attendance[student.attendance.length-1].status === 'Absent' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                        {student.attendance[student.attendance.length-1].status}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                   {isTeacher ? new Date().toLocaleDateString() : student.attendance[student.attendance.length-1].date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {role === UserRole.Parent && (
          <p className="mt-6 text-sm text-gray-600">This is the attendance record for Alex Johnson.</p>
      )}
    </div>
  );
};

export default Attendance;
