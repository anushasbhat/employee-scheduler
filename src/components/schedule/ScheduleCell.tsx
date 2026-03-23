'use client';
import { useDroppable } from '@dnd-kit/core';
import { Task } from '@/types';
import { cn } from '@/lib/utils';
import TaskCard from './TaskCard';

interface Props {
  employeeId: string;
  dateStr: string;
  tasks: Task[];
  isAdmin: boolean;
  isPast: boolean;
  isToday: boolean;
  isWeekend: boolean;
}

export default function ScheduleCell({ employeeId, dateStr, tasks, isAdmin, isPast, isToday, isWeekend }: Props) {
  const dropId = `${employeeId}||${dateStr}`;
  const { setNodeRef, isOver } = useDroppable({
    id: dropId,
    disabled: !isAdmin || (isPast && !isToday),
  });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'border-b border-r border-border calendar-cell p-1.5 transition-all duration-150',
        isToday && 'bg-cyan/5',
        isWeekend && !isToday && 'bg-void/40',
        isPast && !isToday && 'opacity-60',
        isOver && isAdmin && !isPast && 'drop-target-active'
      )}
    >
      <div className="space-y-1">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            isAdmin={isAdmin}
            isPast={isPast && !isToday}
          />
        ))}
      </div>

      {/* Empty state hint on hover */}
      {tasks.length === 0 && isAdmin && !isPast && isOver && (
        <div className="h-10 rounded-lg border border-dashed border-cyan/40 flex items-center justify-center">
          <span className="text-xs text-cyan/60">Drop here</span>
        </div>
      )}
    </div>
  );
}
