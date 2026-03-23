// ─── Auth & Users ────────────────────────────────────────────────────────────

export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // hashed in real app
  role: UserRole;
  teamIds: string[]; // teams this user manages (admin) or belongs to (employee)
  avatar: string;
  title: string;
}

// ─── Teams & Employees ───────────────────────────────────────────────────────

export interface Team {
  id: string;
  name: string;
  adminId: string;
  color: string; // hex for team color coding
  description: string;
  icon: string; // emoji
}

export interface Employee {
  id: string;
  userId: string;
  name: string;
  email: string;
  title: string;
  teamId: string;
  avatar: string;
  skills: string[];
  status: 'active' | 'on-leave' | 'inactive';
  joinDate: string;
  phone?: string;
}

// ─── Schedule ────────────────────────────────────────────────────────────────

export type TaskStatus = 'planned' | 'in-progress' | 'completed' | 'blocked' | 'review';
export type TaskPriority = 'low' | 'medium' | 'high' | 'critical';

export interface Task {
  id: string;
  title: string;
  description: string;
  employeeId: string;
  teamId: string;
  date: string; // ISO date string YYYY-MM-DD
  status: TaskStatus;
  priority: TaskPriority;
  projectName: string;
  hours: number;
  tags: string[];
  color: string; // tailwind color class prefix
  createdAt: string;
  updatedAt: string;
}

// ─── Attendance ──────────────────────────────────────────────────────────────

export type AttendanceStatus =
  | 'present'
  | 'absent'
  | 'late'
  | 'half-day'
  | 'wfh'
  | 'leave'
  | 'holiday'
  | 'weekend';

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  teamId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  checkIn?: string; // HH:MM
  checkOut?: string; // HH:MM
  notes?: string;
  markedBy?: string; // admin userId
}

// ─── UI State ────────────────────────────────────────────────────────────────

export interface WeekRange {
  start: Date;
  end: Date;
}

export interface DragItem {
  taskId: string;
  fromDate: string;
  fromEmployeeId: string;
}
