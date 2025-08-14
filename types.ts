import React from 'react';

export enum UserRole {
  Admin = 'Admin',
  Teacher = 'Teacher',
  Student = 'Student',
  Parent = 'Parent',
}

export type View = 'Dashboard' | 'Attendance' | 'Assignments' | 'Grades' | 'Chat' | 'Admin Panel' | 'My Classes' | "Child's Grades" | "Child's Attendance";

export interface NavItem {
  name: View;
  icon: React.ReactNode;
}

export interface Student {
  id: number;
  name: string;
  attendance: { date: string; status: 'Present' | 'Absent' | 'Late' }[];
  grades: { subject: string; grade: string }[];
}

export interface Assignment {
  id: number;
  title: string;
  course: string;
  dueDate: string;
  status: 'Completed' | 'Pending' | 'Late';
}

export interface ChatMessage {
  id: number;
  sender: 'You' | 'Mr. Davison' | 'Admin Office';
  text: string;
  timestamp: string;
}

export interface AiChatMessage {
  role: 'user' | 'model';
  text: string;
}
