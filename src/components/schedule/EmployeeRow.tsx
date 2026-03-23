'use client';
import { format, isBefore, startOfDay, isToday } from 'date-fns';
import { Employee, Task } from '@/types';
import { cn, getInitials } from '@/lib/utils';
import ScheduleCell from './ScheduleCell';

interface Props {
  employee: Employee;
  weekDays: Date[];
  tasksByDate: Record<string, Task[]>;
  isAdmin: boolean;
  onEmployeeClick: () => void;
}

const STATUS_COLORS: Record<Employee['status'], string> = {
  active: 'bg-emerald',
  'on-leave': 'bg-amber',
  inactive: 'bg-muted',
};

export default function EmployeeRow({ employee, weekDays, tasksByDate, isAdmin, onEmployeeClick }: Props) {
  return (
    <>
      {/* Employee cell */}
      <div className="border-b border-r border-border bg-base/50 px-3 py-3">
        <button
          onClick={onEmployeeClick}
          className="w-full flex items-center gap-3 group hover:bg-surface rounded-xl px-2 py-2 transition-all text-left"
        >
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-xl bg-cyan/15 border border-cyan/25 flex items-center justify-center text-xs font-bold text-cyan">
              {getInitials(employee.name)}
            </div>
            <div className={cn(
              'absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-base',
              STATUS_COLORS[employee.status]
            )} />
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-text-bright truncate group-hover:text-cyan transition-colors">
              {employee.name}
            </p>
            <p className="text-[10px] text-muted truncate">{employee.title}</p>
          </div>
        </button>
      </div>

      {/* Day cells */}
      {weekDays.map((day) => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const isPast = isBefore(startOfDay(day), startOfDay(new Date())) && !isToday(day);
        const isWeekend = day.getDay() === 0 || day.getDay() === 6;

        return (
          <ScheduleCell
            key={`${employee.id}-${dateStr}`}
            employeeId={employee.id}
            dateStr={dateStr}
            tasks={tasksByDate[dateStr] || []}
            isAdmin={isAdmin}
            isPast={isPast}
            isToday={isToday(day)}
            isWeekend={isWeekend}
          />
        );
      })}
    </>
  );
}
