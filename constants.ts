
import React from 'react';
import { UserRole, View, NavItem, Student, Assignment, ChatMessage } from './types';
import { HomeIcon, ClipboardListIcon, TableIcon, ChatAlt2Icon, UserGroupIcon, CogIcon, AcademicCapIcon } from './components/icons/Icons';

export const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  [UserRole.Admin]: [
    { name: 'Dashboard', icon: <HomeIcon /> },
    { name: 'Attendance', icon: <ClipboardListIcon /> },
    { name: 'Assignments', icon: <AcademicCapIcon /> },
    { name: 'Grades', icon: <TableIcon /> },
    { name: 'Chat', icon: <ChatAlt2Icon /> },
    { name: 'Admin Panel', icon: <CogIcon /> },
  ],
  [UserRole.Teacher]: [
    { name: 'Dashboard', icon: <HomeIcon /> },
    { name: 'My Classes', icon: <UserGroupIcon /> },
    { name: 'Attendance', icon: <ClipboardListIcon /> },
    { name: 'Assignments', icon: <AcademicCapIcon /> },
    { name: 'Grades', icon: <TableIcon /> },
    { name: 'Chat', icon: <ChatAlt2Icon /> },
  ],
  [UserRole.Student]: [
    { name: 'Dashboard', icon: <HomeIcon /> },
    { name: 'Assignments', icon: <AcademicCapIcon /> },
    { name: 'Grades', icon: <TableIcon /> },
    { name: 'Attendance', icon: <ClipboardListIcon /> },
    { name: 'Chat', icon: <ChatAlt2Icon /> },
  ],
  [UserRole.Parent]: [
    { name: 'Dashboard', icon: <HomeIcon /> },
    { name: "Child's Grades", icon: <TableIcon /> },
    { name: "Child's Attendance", icon: <ClipboardListIcon /> },
    { name: 'Chat', icon: <ChatAlt2Icon /> },
  ],
};

export const MOCK_STUDENTS: Student[] = [
  {
    id: 1, name: 'Alex Johnson',
    attendance: [{ date: '2024-05-20', status: 'Present' }, { date: '2024-05-21', status: 'Present' }, { date: '2024-05-22', status: 'Absent' }],
    grades: [{ subject: 'Mathematics', grade: 'A-' }, { subject: 'History', grade: 'B+' }, { subject: 'Science', grade: 'A' }]
  },
  {
    id: 2, name: 'Maria Garcia',
    attendance: [{ date: '2024-05-20', status: 'Present' }, { date: '2024-05-21', status: 'Late' }, { date: '2024-05-22', status: 'Present' }],
    grades: [{ subject: 'Mathematics', grade: 'B' }, { subject: 'History', grade: 'A' }, { subject: 'Art', grade: 'A+' }]
  },
  {
    id: 3, name: 'Chen Wei',
    attendance: [{ date: '2024-05-20', status: 'Present' }, { date: '2024-05-21', status: 'Present' }, { date: '2024-05-22', status: 'Present' }],
    grades: [{ subject: 'Physics', grade: 'A' }, { subject: 'Literature', grade: 'B-' }, { subject: 'Science', grade: 'B+' }]
  }
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: 1, title: 'Algebra II: Chapter 5 Problems', course: 'Mathematics', dueDate: '2024-05-28', status: 'Pending' },
  { id: 2, title: 'The Great Gatsby: Essay', course: 'Literature', dueDate: '2024-05-26', status: 'Pending' },
  { id: 3, title: 'Lab Report: Photosynthesis', course: 'Science', dueDate: '2024-05-22', status: 'Completed' },
  { id: 4, title: 'Historical Figure Biography', course: 'History', dueDate: '2024-05-20', status: 'Late' },
];

export const MOCK_CHAT_HISTORY: ChatMessage[] = [
    { id: 1, sender: 'Mr. Davison', text: 'Hi, just a reminder that the field trip permission slip is due tomorrow.', timestamp: '10:45 AM' },
    { id: 2, sender: 'You', text: 'Thank you! I will bring it in tomorrow morning.', timestamp: '10:46 AM'},
    { id: 3, sender: 'Mr. Davison', text: 'Excellent. Have a great day!', timestamp: '10:47 AM'},
];

export const SCHOOL_POLICY = `
Scholara Academy - Official Policies

1.  **Attendance Policy**: Students are expected to attend all classes. An absence is excused only with a note from a parent/guardian or a doctor. More than 5 unexcused absences in a semester will result in a parent-teacher conference. Students arriving more than 10 minutes after the bell are marked as 'Late'.
2.  **Grading Policy**: Grades are calculated on a weighted scale: 40% for major exams, 30% for quizzes, 20% for homework, and 10% for class participation. The grading scale is A (90-100), B (80-89), C (70-79), D (60-69), F (below 60).
3.  **Homework and Assignments**: All assignments are expected to be submitted by the due date specified on the Google Classroom portal. Late submissions will be penalized 10% for each day they are late, up to a maximum of 3 days.
4.  **Digital Citizenship**: Students must use school technology responsibly. Accessing inappropriate content, cyberbullying, or sharing login credentials is strictly prohibited and will result in disciplinary action.
5.  **Contacting Staff**: Parents and students can contact teachers and administration through the integrated Google Chat feature in the Scholara app during school hours (8:00 AM - 4:00 PM).
`;
