'use client';
import { useMemo } from 'react';
import { format, addDays } from 'date-fns';
import { useAppStore } from '@/store/appStore';
import { Users, CheckCircle, XCircle, Home, Clock } from 'lucide-react';
import { AttendanceStatus } from '@/types';

export default function AttendanceStats() {
  const { attendance, selectedTeamId, getEmployeesForTeam, currentWeekStart } = useAppStore();

  const weekDates = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => format(addDays(currentWeekStart, i), 'yyyy-MM-dd')),
    [currentWeekStart]
  );

  const employees = selectedTeamId ? getEmployeesForTeam(selectedTeamId) : [];

  const weekAttendance = attendance.filter(
    (a) => a.teamId === selectedTeamId && weekDates.includes(a.date)
  );

  const byStatus = (s: AttendanceStatus) => weekAttendance.filter((a) => a.status === s).length;

  const total = weekAttendance.length;
  const present = byStatus('present');
  const wfh = byStatus('wfh');
  const absent = byStatus('absent');
  const late = byStatus('late');

  const rate = total > 0 ? Math.round(((present + wfh + late) / total) * 100) : 0;

  const stats = [
    { label: 'Team Size', value: employees.length, icon: Users, color: 'text-text-bright', bg: 'bg-surface border-border' },
    { label: 'Present', value: present, icon: CheckCircle, color: 'text-emerald-bright', bg: 'bg-emerald/10 border-emerald/25' },
    { label: 'WFH', value: wfh, icon: Home, color: 'text-cyan-bright', bg: 'bg-cyan/10 border-cyan/25' },
    { label: 'Late', value: late, icon: Clock, color: 'text-amber-bright', bg: 'bg-amber/10 border-amber/25' },
    { label: 'Absent', value: absent, icon: XCircle, color: 'text-rose-bright', bg: 'bg-rose/10 border-rose/25' },
    { label: 'Attendance Rate', value: `${rate}%`, icon: CheckCircle, color: 'text-violet-bright', bg: 'bg-violet/10 border-violet/25' },
  ];

  return (
    <div className="px-6 py-4 border-b border-border bg-base/50">
      <div className="grid grid-cols-6 gap-3">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${bg}`}>
            <Icon className={`w-4 h-4 shrink-0 ${color}`} />
            <div>
              <p className={`text-lg font-bold ${color}`} style={{fontFamily: 'Syne, sans-serif'}}>{value}</p>
              <p className="text-[10px] text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
