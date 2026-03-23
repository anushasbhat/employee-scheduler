import { User, Team, Employee, Task, AttendanceRecord } from '@/types';
import { format, subDays, addDays, startOfWeek } from 'date-fns';

// ─── Helper ───────────────────────────────────────────────────────────────────
const today = new Date();
const fmt = (d: Date) => format(d, 'yyyy-MM-dd');
const weekStart = startOfWeek(today, { weekStartsOn: 1 });

// ─── Users (Admins + Employees) ───────────────────────────────────────────────
export const MOCK_USERS: User[] = [
  {
    id: 'admin-1',
    name: 'Alex Morgan',
    email: 'alex@nexus.io',
    password: 'admin123',
    role: 'admin',
    teamIds: ['team-alpha', 'team-beta'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Alex',
    title: 'Engineering Director',
  },
  {
    id: 'admin-2',
    name: 'Jordan Lee',
    email: 'jordan@nexus.io',
    password: 'admin123',
    role: 'admin',
    teamIds: ['team-gamma'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Jordan',
    title: 'Product Director',
  },
  // Employees - Team Alpha
  {
    id: 'emp-u-1',
    name: 'Priya Sharma',
    email: 'priya@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-alpha'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Priya',
    title: 'Senior Engineer',
  },
  {
    id: 'emp-u-2',
    name: 'Marcus Chen',
    email: 'marcus@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-alpha'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Marcus',
    title: 'Frontend Engineer',
  },
  {
    id: 'emp-u-3',
    name: 'Sofia Reyes',
    email: 'sofia@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-alpha'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Sofia',
    title: 'Backend Engineer',
  },
  {
    id: 'emp-u-4',
    name: 'Liam Walsh',
    email: 'liam@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-alpha'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Liam',
    title: 'DevOps Engineer',
  },
  {
    id: 'emp-u-5',
    name: 'Aiko Tanaka',
    email: 'aiko@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-alpha'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Aiko',
    title: 'QA Engineer',
  },
  // Employees - Team Beta
  {
    id: 'emp-u-6',
    name: 'David Okafor',
    email: 'david@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-beta'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=David',
    title: 'Senior Designer',
  },
  {
    id: 'emp-u-7',
    name: 'Emma Larsson',
    email: 'emma@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-beta'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Emma',
    title: 'UX Designer',
  },
  {
    id: 'emp-u-8',
    name: 'Raj Patel',
    email: 'raj@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-beta'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Raj',
    title: 'Data Engineer',
  },
  {
    id: 'emp-u-9',
    name: 'Nadia Kowalski',
    email: 'nadia@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-beta'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Nadia',
    title: 'Fullstack Engineer',
  },
  {
    id: 'emp-u-10',
    name: 'Carlos Vega',
    email: 'carlos@nexus.io',
    password: 'emp123',
    role: 'employee',
    teamIds: ['team-beta'],
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Carlos',
    title: 'ML Engineer',
  },
];

// ─── Teams ────────────────────────────────────────────────────────────────────
export const MOCK_TEAMS: Team[] = [
  {
    id: 'team-alpha',
    name: 'Team Alpha',
    adminId: 'admin-1',
    color: '#06B6D4',
    description: 'Core platform engineering team',
    icon: '⚡',
  },
  {
    id: 'team-beta',
    name: 'Team Beta',
    adminId: 'admin-1',
    color: '#8B5CF6',
    description: 'Product & design systems team',
    icon: '🎯',
  },
  {
    id: 'team-gamma',
    name: 'Team Gamma',
    adminId: 'admin-2',
    color: '#10B981',
    description: 'Growth & analytics team',
    icon: '📊',
  },
];

// ─── Employees ────────────────────────────────────────────────────────────────
export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1', userId: 'emp-u-1', name: 'Priya Sharma',
    email: 'priya@nexus.io', title: 'Senior Engineer', teamId: 'team-alpha',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Priya',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
    status: 'active', joinDate: '2022-03-15',
  },
  {
    id: 'emp-2', userId: 'emp-u-2', name: 'Marcus Chen',
    email: 'marcus@nexus.io', title: 'Frontend Engineer', teamId: 'team-alpha',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Marcus',
    skills: ['Vue.js', 'CSS', 'Figma', 'JavaScript'],
    status: 'active', joinDate: '2023-01-10',
  },
  {
    id: 'emp-3', userId: 'emp-u-3', name: 'Sofia Reyes',
    email: 'sofia@nexus.io', title: 'Backend Engineer', teamId: 'team-alpha',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Sofia',
    skills: ['Go', 'PostgreSQL', 'Redis', 'Docker'],
    status: 'active', joinDate: '2021-08-20',
  },
  {
    id: 'emp-4', userId: 'emp-u-4', name: 'Liam Walsh',
    email: 'liam@nexus.io', title: 'DevOps Engineer', teamId: 'team-alpha',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Liam',
    skills: ['Kubernetes', 'Terraform', 'CI/CD', 'GCP'],
    status: 'on-leave', joinDate: '2022-11-05',
  },
  {
    id: 'emp-5', userId: 'emp-u-5', name: 'Aiko Tanaka',
    email: 'aiko@nexus.io', title: 'QA Engineer', teamId: 'team-alpha',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Aiko',
    skills: ['Cypress', 'Jest', 'Playwright', 'API Testing'],
    status: 'active', joinDate: '2023-06-01',
  },
  {
    id: 'emp-6', userId: 'emp-u-6', name: 'David Okafor',
    email: 'david@nexus.io', title: 'Senior Designer', teamId: 'team-beta',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=David',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'Brand'],
    status: 'active', joinDate: '2021-04-12',
  },
  {
    id: 'emp-7', userId: 'emp-u-7', name: 'Emma Larsson',
    email: 'emma@nexus.io', title: 'UX Designer', teamId: 'team-beta',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Emma',
    skills: ['User Research', 'Wireframing', 'Usability Testing', 'Sketch'],
    status: 'active', joinDate: '2022-09-14',
  },
  {
    id: 'emp-8', userId: 'emp-u-8', name: 'Raj Patel',
    email: 'raj@nexus.io', title: 'Data Engineer', teamId: 'team-beta',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Raj',
    skills: ['Python', 'Spark', 'Airflow', 'BigQuery'],
    status: 'active', joinDate: '2022-05-30',
  },
  {
    id: 'emp-9', userId: 'emp-u-9', name: 'Nadia Kowalski',
    email: 'nadia@nexus.io', title: 'Fullstack Engineer', teamId: 'team-beta',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Nadia',
    skills: ['React', 'Django', 'PostgreSQL', 'GraphQL'],
    status: 'active', joinDate: '2023-02-22',
  },
  {
    id: 'emp-10', userId: 'emp-u-10', name: 'Carlos Vega',
    email: 'carlos@nexus.io', title: 'ML Engineer', teamId: 'team-beta',
    avatar: 'https://api.dicebear.com/8.x/lorelei/svg?seed=Carlos',
    skills: ['PyTorch', 'MLflow', 'Python', 'CUDA'],
    status: 'active', joinDate: '2023-04-17',
  },
];

// ─── Task Generator ───────────────────────────────────────────────────────────
const TASK_TEMPLATES = [
  { title: 'API Gateway Refactor', project: 'Platform 3.0', color: 'cyan', priority: 'high' as const, hours: 6 },
  { title: 'Unit Test Coverage', project: 'QA Initiative', color: 'emerald', priority: 'medium' as const, hours: 4 },
  { title: 'Sprint Planning', project: 'Agile Ops', color: 'violet', priority: 'medium' as const, hours: 2 },
  { title: 'Code Review', project: 'Platform 3.0', color: 'indigo', priority: 'low' as const, hours: 3 },
  { title: 'Database Optimization', project: 'Infra', color: 'amber', priority: 'critical' as const, hours: 8 },
  { title: 'CI/CD Pipeline Setup', project: 'DevOps', color: 'cyan', priority: 'high' as const, hours: 5 },
  { title: 'Design System Tokens', project: 'Design System', color: 'violet', priority: 'medium' as const, hours: 4 },
  { title: 'User Research Session', project: 'UX Research', color: 'rose', priority: 'high' as const, hours: 3 },
  { title: 'Dashboard Wireframes', project: 'Analytics MVP', color: 'indigo', priority: 'medium' as const, hours: 5 },
  { title: 'Performance Audit', project: 'Platform 3.0', color: 'amber', priority: 'high' as const, hours: 6 },
  { title: 'Kubernetes Migration', project: 'Infra', color: 'emerald', priority: 'critical' as const, hours: 8 },
  { title: 'Feature Flags Implementation', project: 'Platform 3.0', color: 'cyan', priority: 'medium' as const, hours: 4 },
  { title: 'Data Pipeline ETL', project: 'Data Platform', color: 'violet', priority: 'high' as const, hours: 7 },
  { title: 'ML Model Training', project: 'AI Features', color: 'rose', priority: 'high' as const, hours: 8 },
  { title: 'Security Audit', project: 'Security', color: 'amber', priority: 'critical' as const, hours: 6 },
];

const STATUS_CYCLE: Task['status'][] = ['planned', 'in-progress', 'completed', 'review', 'blocked'];

let taskCounter = 1;
function generateTask(employeeId: string, teamId: string, date: Date, templateIndex: number): Task {
  const template = TASK_TEMPLATES[templateIndex % TASK_TEMPLATES.length];
  const id = `task-${taskCounter++}`;
  const dateStr = fmt(date);
  return {
    id,
    title: template.title,
    description: `Working on ${template.project} - ${template.title.toLowerCase()} for sprint deliverables.`,
    employeeId,
    teamId,
    date: dateStr,
    status: STATUS_CYCLE[taskCounter % STATUS_CYCLE.length],
    priority: template.priority,
    projectName: template.project,
    hours: template.hours,
    tags: [template.project, template.priority],
    color: template.color,
    createdAt: dateStr,
    updatedAt: dateStr,
  };
}

// Generate tasks for 3 weeks: prev, current, next
function generateTasksForTeam(employees: Employee[], teamId: string): Task[] {
  const tasks: Task[] = [];
  const weekdays = [0, 1, 2, 3, 4]; // Mon-Fri

  for (let weekOffset = -1; weekOffset <= 1; weekOffset++) {
    const ws = addDays(weekStart, weekOffset * 7);
    employees.forEach((emp, empIdx) => {
      weekdays.forEach((dayOffset) => {
        const day = addDays(ws, dayOffset);
        // 1-2 tasks per employee per day
        const taskCount = (empIdx + dayOffset) % 3 === 0 ? 2 : 1;
        for (let t = 0; t < taskCount; t++) {
          tasks.push(generateTask(emp.id, teamId, day, empIdx * 5 + dayOffset + t));
        }
      });
    });
  }
  return tasks;
}

const alphaEmployees = MOCK_EMPLOYEES.filter(e => e.teamId === 'team-alpha');
const betaEmployees = MOCK_EMPLOYEES.filter(e => e.teamId === 'team-beta');

export const MOCK_TASKS: Task[] = [
  ...generateTasksForTeam(alphaEmployees, 'team-alpha'),
  ...generateTasksForTeam(betaEmployees, 'team-beta'),
];

// ─── Attendance ────────────────────────────────────────────────────────────────
const ATTENDANCE_STATUSES: AttendanceRecord['status'][] = [
  'present', 'present', 'present', 'wfh', 'late', 'present', 'absent', 'present', 'present', 'wfh',
];

function generateAttendance(employees: Employee[], teamId: string): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  let counter = 1;

  for (let weekOffset = -1; weekOffset <= 0; weekOffset++) {
    const ws = addDays(weekStart, weekOffset * 7);
    for (let d = 0; d < 5; d++) {
      const day = addDays(ws, d);
      // Don't generate future records
      if (day > today && weekOffset === 0) continue;

      employees.forEach((emp, empIdx) => {
        const status = ATTENDANCE_STATUSES[(empIdx + d + counter) % ATTENDANCE_STATUSES.length];
        records.push({
          id: `att-${counter++}`,
          employeeId: emp.id,
          teamId,
          date: fmt(day),
          status,
          checkIn: status === 'absent' ? undefined : status === 'late' ? '09:45' : '09:00',
          checkOut: status === 'absent' ? undefined : '18:00',
          notes: status === 'absent' ? 'Sick leave' : undefined,
          markedBy: 'admin-1',
        });
      });
    }
  }
  return records;
}

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  ...generateAttendance(alphaEmployees, 'team-alpha'),
  ...generateAttendance(betaEmployees, 'team-beta'),
];
