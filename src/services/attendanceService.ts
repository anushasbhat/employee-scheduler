import { AttendanceRecord, AttendanceStatus } from '@/types';
import { MOCK_ATTENDANCE } from './mockData';
import { format, isBefore, startOfDay } from 'date-fns';

let records: AttendanceRecord[] = [...MOCK_ATTENDANCE];

export const attendanceService = {
  getByTeamAndWeek(teamId: string, weekDates: string[]): AttendanceRecord[] {
    return records.filter(
      (r) => r.teamId === teamId && weekDates.includes(r.date)
    );
  },

  getByEmployee(employeeId: string, weekDates: string[]): AttendanceRecord[] {
    return records.filter(
      (r) => r.employeeId === employeeId && weekDates.includes(r.date)
    );
  },

  markAttendance(
    employeeId: string,
    teamId: string,
    date: string,
    status: AttendanceStatus,
    markedBy: string,
    extra?: { checkIn?: string; checkOut?: string; notes?: string }
  ): AttendanceRecord {
    // Prevent editing past weeks – only allow current week and future
    const recordDate = new Date(date);
    const today = startOfDay(new Date());
    // Allow current day and forward only
    if (isBefore(recordDate, today)) {
      throw new Error('Cannot edit attendance for past dates.');
    }

    const existing = records.find(
      (r) => r.employeeId === employeeId && r.date === date
    );

    if (existing) {
      const idx = records.indexOf(existing);
      records[idx] = { ...existing, status, markedBy, ...extra };
      return records[idx];
    }

    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId,
      teamId,
      date,
      status,
      markedBy,
      ...extra,
    };
    records.push(newRecord);
    return newRecord;
  },

  getStats(teamId: string, weekDates: string[]) {
    const weekRecords = this.getByTeamAndWeek(teamId, weekDates);
    const total = weekRecords.length;
    const present = weekRecords.filter((r) =>
      ['present', 'wfh', 'late'].includes(r.status)
    ).length;
    const absent = weekRecords.filter((r) => r.status === 'absent').length;
    const onLeave = weekRecords.filter((r) => r.status === 'leave').length;
    return { total, present, absent, onLeave, rate: total ? Math.round((present / total) * 100) : 0 };
  },
};
