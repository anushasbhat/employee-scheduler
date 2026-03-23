import { clsx, type ClassValue } from 'clsx';
import { format, isToday, isBefore, startOfDay } from 'date-fns';
import { TaskStatus, TaskPriority, AttendanceStatus } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: Date | string, fmt = 'MMM d'): string {
  return format(new Date(date), fmt);
}

export function isPastDate(date: string): boolean {
  return isBefore(startOfDay(new Date(date)), startOfDay(new Date()));
}

export function isCurrentDay(date: string): boolean {
  return isToday(new Date(date));
}

// ─── Task Styling ─────────────────────────────────────────────────────────────
export const TASK_COLOR_MAP: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  cyan: {
    bg: 'bg-cyan-glow',
    border: 'border-cyan/40',
    text: 'text-cyan-bright',
    badge: 'bg-cyan/20 text-cyan-bright',
  },
  indigo: {
    bg: 'bg-indigo/10',
    border: 'border-indigo/40',
    text: 'text-indigo-bright',
    badge: 'bg-indigo/20 text-indigo-bright',
  },
  violet: {
    bg: 'bg-violet/10',
    border: 'border-violet/40',
    text: 'text-violet-bright',
    badge: 'bg-violet/20 text-violet-bright',
  },
  emerald: {
    bg: 'bg-emerald/10',
    border: 'border-emerald/40',
    text: 'text-emerald-bright',
    badge: 'bg-emerald/20 text-emerald-bright',
  },
  amber: {
    bg: 'bg-amber/10',
    border: 'border-amber/40',
    text: 'text-amber-bright',
    badge: 'bg-amber/20 text-amber-bright',
  },
  rose: {
    bg: 'bg-rose/10',
    border: 'border-rose/40',
    text: 'text-rose-bright',
    badge: 'bg-rose/20 text-rose-bright',
  },
};

export const STATUS_STYLES: Record<TaskStatus, { label: string; color: string; dot: string }> = {
  planned: { label: 'Planned', color: 'text-text-dim', dot: 'bg-muted' },
  'in-progress': { label: 'In Progress', color: 'text-cyan-bright', dot: 'bg-cyan' },
  completed: { label: 'Completed', color: 'text-emerald-bright', dot: 'bg-emerald' },
  review: { label: 'In Review', color: 'text-violet-bright', dot: 'bg-violet' },
  blocked: { label: 'Blocked', color: 'text-rose-bright', dot: 'bg-rose' },
};

export const PRIORITY_STYLES: Record<TaskPriority, { label: string; color: string; bg: string }> = {
  low: { label: 'Low', color: 'text-text-dim', bg: 'bg-surface' },
  medium: { label: 'Medium', color: 'text-amber-bright', bg: 'bg-amber/10' },
  high: { label: 'High', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  critical: { label: 'Critical', color: 'text-rose-bright', bg: 'bg-rose/10' },
};

export const ATTENDANCE_STYLES: Record<AttendanceStatus, { label: string; bg: string; text: string; dot: string }> = {
  present: { label: 'Present', bg: 'bg-emerald/15', text: 'text-emerald-bright', dot: 'bg-emerald' },
  absent: { label: 'Absent', bg: 'bg-rose/15', text: 'text-rose-bright', dot: 'bg-rose' },
  late: { label: 'Late', bg: 'bg-amber/15', text: 'text-amber-bright', dot: 'bg-amber' },
  'half-day': { label: 'Half Day', bg: 'bg-orange-400/15', text: 'text-orange-400', dot: 'bg-orange-400' },
  wfh: { label: 'WFH', bg: 'bg-cyan/15', text: 'text-cyan-bright', dot: 'bg-cyan' },
  leave: { label: 'Leave', bg: 'bg-violet/15', text: 'text-violet-bright', dot: 'bg-violet' },
  holiday: { label: 'Holiday', bg: 'bg-indigo/15', text: 'text-indigo-bright', dot: 'bg-indigo' },
  weekend: { label: 'Weekend', bg: 'bg-border', text: 'text-muted', dot: 'bg-muted' },
};

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
