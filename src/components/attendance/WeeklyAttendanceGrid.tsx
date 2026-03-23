'use client';
import { useMemo } from 'react';
import { format, addDays, isToday, isBefore, startOfDay } from 'date-fns';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { AttendanceStatus } from '@/types';
import { cn, ATTENDANCE_STYLES, getInitials } from '@/lib/utils';
import { Lock } from 'lucide-react';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const ATTENDANCE_OPTIONS: AttendanceStatus[] = ['present', 'wfh', 'late', 'half-day', 'absent', 'leave'];

export default function WeeklyAttendanceGrid() {
  const { user } = useAuthStore();
  const {
    currentWeekStart, attendance, selectedTeamId,
    getEmployeesForTeam, markAttendance, setSelectedEmployee
  } = useAppStore();

  const isAdmin = user?.role === 'admin';

  const weekDays = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i)),
    [currentWeekStart]
  );

  const employees = selectedTeamId ? getEmployeesForTeam(selectedTeamId) : [];

  const getRecord = (employeeId: string, dateStr: string) =>
    attendance.find((a) => a.employeeId === employeeId && a.date === dateStr);

  return (
    <div className="min-w-[1100px]">
      {/* Header */}
      <div className="calendar-grid sticky top-0 z-20">
        <div className="bg-base border-b border-r border-border px-5 py-4">
          <span className="text-xs text-muted font-mono uppercase tracking-widest">Employee</span>
        </div>
        {weekDays.map((day, i) => {
          const today = isToday(day);
          const isWeekend = i >= 5;
          return (
            <div
              key={i}
              className={cn(
                'bg-base border-b border-r border-border px-3 py-3 text-center',
                today && 'bg-cyan/8'
              )}
            >
              <p className={cn('text-[10px] uppercase tracking-widest font-mono mb-1', today ? 'text-cyan' : 'text-muted')}>
                {DAY_LABELS[i]}
              </p>
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mx-auto',
                today ? 'bg-cyan text-void' : isWeekend ? 'text-border-bright' : 'text-text-bright'
              )}>
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>

      {/* Employee Rows */}
      {employees.map((employee) => (
        <div key={employee.id} className="calendar-grid">
          {/* Employee cell */}
          <div className="border-b border-r border-border bg-base/50 px-3 py-3">
            <button
              onClick={() => setSelectedEmployee(employee.id)}
              className="w-full flex items-center gap-3 hover:bg-surface rounded-xl px-2 py-2 transition-all text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-violet/15 border border-violet/25 flex items-center justify-center text-xs font-bold text-violet-bright shrink-0">
                {getInitials(employee.name)}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-text-bright truncate group-hover:text-violet-bright transition-colors">
                  {employee.name}
                </p>
                <p className="text-[10px] text-muted truncate">{employee.title}</p>
              </div>
            </button>
          </div>

          {/* Day cells */}
          {weekDays.map((day, i) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const isPast = isBefore(startOfDay(day), startOfDay(new Date())) && !isToday(day);
            const isWeekend = i >= 5;
            const record = getRecord(employee.id, dateStr);
            const status = record?.status ?? (isWeekend ? 'weekend' : undefined);
            const style = status ? ATTENDANCE_STYLES[status] : null;

            return (
              <div
                key={dateStr}
                className={cn(
                  'border-b border-r border-border p-2 min-h-[70px] flex flex-col items-center justify-center gap-1.5 transition-all',
                  isToday(day) && 'bg-cyan/5',
                  isWeekend && 'bg-void/40',
                  isPast && 'opacity-70'
                )}
              >
                {/* Status badge */}
                {style && (
                  <div className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-lg', style.bg)}>
                    <div className={cn('w-1.5 h-1.5 rounded-full', style.dot)} />
                    <span className={cn('text-[10px] font-medium', style.text)}>{style.label}</span>
                  </div>
                )}

                {/* Time if available */}
                {record?.checkIn && !isWeekend && (
                  <p className="text-[10px] font-mono text-muted">
                    {record.checkIn}–{record.checkOut ?? '–'}
                  </p>
                )}

                {/* Edit dropdown for admin on non-past dates */}
                {isAdmin && !isPast && !isWeekend && (
                  <select
                    value={status || ''}
                    onChange={(e) => {
                      if (user && e.target.value) {
                        markAttendance(
                          employee.id,
                          employee.teamId,
                          dateStr,
                          e.target.value as AttendanceStatus,
                          user.id
                        );
                      }
                    }}
                    className="text-[9px] bg-surface border border-border rounded px-1 py-0.5 text-muted hover:border-border-bright focus:outline-none focus:border-cyan/40 w-full max-w-[90px] transition-all cursor-pointer"
                  >
                    <option value="">— Mark —</option>
                    {ATTENDANCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {ATTENDANCE_STYLES[opt].label}
                      </option>
                    ))}
                  </select>
                )}

                {/* Lock icon for past dates */}
                {isPast && !status && (
                  <Lock className="w-3 h-3 text-muted/40" />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
