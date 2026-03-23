import { Task } from '@/types';
import { MOCK_TASKS } from './mockData';

// Simulated in-memory store (mimics DB)
let tasks: Task[] = [...MOCK_TASKS];

export const scheduleService = {
  getTasksByTeamAndWeek(teamId: string, weekDates: string[]): Task[] {
    return tasks.filter(
      (t) => t.teamId === teamId && weekDates.includes(t.date)
    );
  },

  getTasksByEmployee(employeeId: string, weekDates: string[]): Task[] {
    return tasks.filter(
      (t) => t.employeeId === employeeId && weekDates.includes(t.date)
    );
  },

  moveTask(taskId: string, toDate: string, toEmployeeId: string): Task | null {
    const idx = tasks.findIndex((t) => t.id === taskId);
    if (idx === -1) return null;
    tasks[idx] = {
      ...tasks[idx],
      date: toDate,
      employeeId: toEmployeeId,
      updatedAt: new Date().toISOString(),
    };
    return tasks[idx];
  },

  createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    return newTask;
  },

  updateTask(taskId: string, updates: Partial<Task>): Task | null {
    const idx = tasks.findIndex((t) => t.id === taskId);
    if (idx === -1) return null;
    tasks[idx] = { ...tasks[idx], ...updates, updatedAt: new Date().toISOString() };
    return tasks[idx];
  },

  deleteTask(taskId: string): boolean {
    const before = tasks.length;
    tasks = tasks.filter((t) => t.id !== taskId);
    return tasks.length < before;
  },

  getAllTasksForTeam(teamId: string): Task[] {
    return tasks.filter((t) => t.teamId === teamId);
  },
};
