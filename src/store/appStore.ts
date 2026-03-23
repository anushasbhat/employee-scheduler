'use client';
import { create } from 'zustand';
import { Team, Employee, Task, AttendanceRecord } from '@/types';
import { MOCK_TEAMS, MOCK_EMPLOYEES } from '@/services/mockData';
import { scheduleService } from '@/services/scheduleService';
import { attendanceService } from '@/services/attendanceService';
import { startOfWeek, addDays, format } from 'date-fns';

const fmt = (d: Date) => format(d, 'yyyy-MM-dd');

function getWeekDates(weekStart: Date): string[] {
  return Array.from({ length: 7 }, (_, i) => fmt(addDays(weekStart, i)));
}

interface AppState {
  selectedTeamId: string | null;
  currentWeekStart: Date;
  teams: Team[];
  employees: Employee[];
  tasks: Task[];
  attendance: AttendanceRecord[];
  selectedEmployeeId: string | null;

  setSelectedTeam: (teamId: string) => void;
  goToNextWeek: () => void;
  goToPrevWeek: () => void;
  goToCurrentWeek: () => void;
  setSelectedEmployee: (id: string | null) => void;
  loadDataForWeek: (teamId: string, weekStart: Date) => void;
  moveTask: (taskId: string, toDate: string, toEmployeeId: string) => void;
  markAttendance: (
    employeeId: string,
    teamId: string,
    date: string,
    status: AttendanceRecord['status'],
    markedBy: string
  ) => void;
  getWeekDates: () => string[];
  getTeamsForUser: (teamIds: string[]) => Team[];
  getEmployeesForTeam: (teamId: string) => Employee[];
  getEmployeeById: (id: string) => Employee | undefined;
}

export const useAppStore = create<AppState>()((set, get) => ({
  selectedTeamId: null,
  currentWeekStart: startOfWeek(new Date(), { weekStartsOn: 1 }),
  teams: MOCK_TEAMS,
  employees: MOCK_EMPLOYEES,
  tasks: [],
  attendance: [],
  selectedEmployeeId: null,

  getWeekDates: () => {
    const { currentWeekStart } = get();
    return getWeekDates(currentWeekStart);
  },

  getTeamsForUser: (teamIds) => {
    return MOCK_TEAMS.filter((t) => teamIds.includes(t.id));
  },

  getEmployeesForTeam: (teamId) => {
    return MOCK_EMPLOYEES.filter((e) => e.teamId === teamId);
  },

  getEmployeeById: (id) => {
    return MOCK_EMPLOYEES.find((e) => e.id === id);
  },

  setSelectedTeam: (teamId) => {
    const { currentWeekStart } = get();
    set({ selectedTeamId: teamId, selectedEmployeeId: null });
    get().loadDataForWeek(teamId, currentWeekStart);
  },

  goToNextWeek: () => {
    const { currentWeekStart, selectedTeamId } = get();
    const next = addDays(currentWeekStart, 7);
    set({ currentWeekStart: next });
    if (selectedTeamId) get().loadDataForWeek(selectedTeamId, next);
  },

  goToPrevWeek: () => {
    const { currentWeekStart, selectedTeamId } = get();
    const prev = addDays(currentWeekStart, -7);
    set({ currentWeekStart: prev });
    if (selectedTeamId) get().loadDataForWeek(selectedTeamId, prev);
  },

  goToCurrentWeek: () => {
    const now = startOfWeek(new Date(), { weekStartsOn: 1 });
    const { selectedTeamId } = get();
    set({ currentWeekStart: now });
    if (selectedTeamId) get().loadDataForWeek(selectedTeamId, now);
  },

  setSelectedEmployee: (id) => set({ selectedEmployeeId: id }),

  loadDataForWeek: (teamId, weekStart) => {
    const dates = getWeekDates(weekStart);
    const tasks = scheduleService.getTasksByTeamAndWeek(teamId, dates);
    const attendance = attendanceService.getByTeamAndWeek(teamId, dates);
    set({ tasks, attendance });
  },

  moveTask: (taskId, toDate, toEmployeeId) => {
    const updated = scheduleService.moveTask(taskId, toDate, toEmployeeId);
    if (updated) {
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === taskId ? updated : t)),
      }));
    }
  },

  markAttendance: (employeeId, teamId, date, status, markedBy) => {
    try {
      const record = attendanceService.markAttendance(
        employeeId, teamId, date, status, markedBy
      );
      set((state) => {
        const existing = state.attendance.find(
          (a) => a.employeeId === employeeId && a.date === date
        );
        if (existing) {
          return {
            attendance: state.attendance.map((a) =>
              a.employeeId === employeeId && a.date === date ? record : a
            ),
          };
        }
        return { attendance: [...state.attendance, record] };
      });
    } catch (e) {
      console.warn('Cannot edit past attendance:', e);
    }
  },
}));
