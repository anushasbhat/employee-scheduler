'use client';
import { useMemo } from 'react';
import { format, addDays } from 'date-fns';
import { useAppStore } from '@/store/appStore';
import { cn, ATTENDANCE_STYLES, getInitials } from '@/lib/utils';
import { X, Calendar, TrendingUp, Clock } from 'lucide-react';

interface Props {
  employeeId: string;
  onClose: () => void;
}

export default function AttendanceSidebar({ employeeId, onClose }: Props) {
  const { getEmployeeById, attendance, currentWeekStart } = useAppStore();
  const employee = getEmployeeById(employeeId);

  const weekDates = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => format(addDays(currentWeekStart, i), 'yyyy-MM-dd')),
    [currentWeekStart]
  );

  const weekRecords = attendance.filter(
    (a) => a.employeeId === employeeId && weekDates.includes(a.date)
  );

  const presentDays = weekRecords.filter((r) => ['present', 'wfh', 'late'].includes(r.status)).length;
  const absentDays = weekRecords.filter((r) => r.status === 'absent').length;
  const workingDays = weekDates.filter((_, i) => i < 5).length;

  if (!employee) return null;

  return (
    <aside className="w-80 shrink-0 border-l border-border bg-base flex flex-col h-full animate-slide-in-right">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-violet/15 border border-violet/30 flex items-center justify-center font-bold text-violet-bright shrink-0">
            {getInitials(employee.name)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-text-bright text-sm" style={{fontFamily: 'Syne, sans-serif'}}>
              {employee.name}
            </h3>
            <p className="text-xs text-text-dim">{employee.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg border border-border flex items-center justify-center hover:bg-surface transition-all shrink-0"
          >
            <X className="w-3.5 h-3.5 text-text-dim" />
          </button>
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="bg-surface border border-border rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-emerald-bright" style={{fontFamily: 'Syne, sans-serif'}}>{presentDays}</p>
            <p className="text-[10px] text-muted">Present</p>
          </div>
          <div className="bg-surface border border-border rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-rose-bright" style={{fontFamily: 'Syne, sans-serif'}}>{absentDays}</p>
            <p className="text-[10px] text-muted">Absent</p>
          </div>
          <div className="bg-surface border border-border rounded-xl p-2.5 text-center">
            <p className="text-lg font-bold text-cyan-bright" style={{fontFamily: 'Syne, sans-serif'}}>
              {workingDays > 0 ? Math.round((presentDays / workingDays) * 100) : 0}%
            </p>
            <p className="text-[10px] text-muted">Rate</p>
          </div>
        </div>
      </div>

      {/* Day-by-day */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <p className="text-[10px] uppercase tracking-widest text-muted font-mono mb-3 flex items-center gap-1.5">
          <Calendar className="w-3 h-3" /> Weekly Breakdown
        </p>

        <div className="space-y-2">
          {weekDates.slice(0, 5).map((date) => {
            const record = weekRecords.find((r) => r.date === date);
            const status = record?.status;
            const style = status ? ATTENDANCE_STYLES[status] : null;

            return (
              <div
                key={date}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface border border-border"
              >
                <div className="w-14 shrink-0">
                  <p className="text-[10px] font-mono text-muted">{format(new Date(date + 'T00:00:00'), 'EEE')}</p>
                  <p className="text-xs font-semibold text-text">{format(new Date(date + 'T00:00:00'), 'MMM d')}</p>
                </div>

                {style ? (
                  <>
                    <div className={cn('flex items-center gap-1.5 px-2 py-1 rounded-lg flex-1', style.bg)}>
                      <div className={cn('w-1.5 h-1.5 rounded-full', style.dot)} />
                      <span className={cn('text-[10px] font-medium', style.text)}>{style.label}</span>
                    </div>
                    {record?.checkIn && (
                      <div className="flex items-center gap-1 shrink-0">
                        <Clock className="w-2.5 h-2.5 text-muted" />
                        <span className="text-[10px] font-mono text-muted">{record.checkIn}</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex-1">
                    <span className="text-[10px] text-muted italic">Not marked</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Notes */}
        {weekRecords.some((r) => r.notes) && (
          <div className="mt-4">
            <p className="text-[10px] uppercase tracking-widest text-muted font-mono mb-2">Notes</p>
            {weekRecords.filter((r) => r.notes).map((r) => (
              <div key={r.id} className="px-3 py-2 rounded-xl bg-amber/10 border border-amber/25 mb-2">
                <p className="text-[10px] text-amber-bright font-mono">
                  {format(new Date(r.date + 'T00:00:00'), 'EEE MMM d')}
                </p>
                <p className="text-xs text-text-dim mt-0.5">{r.notes}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
