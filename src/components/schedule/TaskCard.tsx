'use client';
import { useDraggable } from '@dnd-kit/core';
import { Task } from '@/types';
import { cn, TASK_COLOR_MAP, STATUS_STYLES, PRIORITY_STYLES } from '@/lib/utils';
import { Clock, AlertCircle } from 'lucide-react';

interface Props {
  task: Task;
  isAdmin?: boolean;
  isPast?: boolean;
  isDragging?: boolean;
  compact?: boolean;
}

export default function TaskCard({ task, isAdmin = false, isPast = false, isDragging = false, compact = false }: Props) {
  const { attributes, listeners, setNodeRef, transform, isDragging: localDragging } = useDraggable({
    id: task.id,
    disabled: !isAdmin || isPast,
  });

  const colorStyles = TASK_COLOR_MAP[task.color] || TASK_COLOR_MAP.cyan;
  const statusStyle = STATUS_STYLES[task.status];
  const priorityStyle = PRIORITY_STYLES[task.priority];

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(isAdmin && !isPast ? listeners : {})}
      {...(isAdmin && !isPast ? attributes : {})}
      className={cn(
        'group relative rounded-lg border p-1.5 text-left w-full transition-all duration-150 select-none',
        colorStyles.bg,
        colorStyles.border,
        isAdmin && !isPast ? 'cursor-grab active:cursor-grabbing hover:brightness-110' : 'cursor-default',
        localDragging && 'dragging-task opacity-30',
        isDragging && 'shadow-elevated'
      )}
    >
      {/* Priority indicator */}
      {task.priority === 'critical' && (
        <div className="absolute top-1 right-1">
          <AlertCircle className="w-2.5 h-2.5 text-rose" />
        </div>
      )}

      {/* Title */}
      <p className={cn('text-[11px] font-semibold leading-tight truncate pr-3', colorStyles.text)}>
        {task.title}
      </p>

      {!compact && (
        <>
          {/* Project */}
          <p className="text-[10px] text-muted truncate mt-0.5">{task.projectName}</p>

          {/* Footer */}
          <div className="flex items-center gap-1.5 mt-1">
            {/* Status dot */}
            <div className={cn('w-1.5 h-1.5 rounded-full shrink-0', statusStyle.dot)} />
            <span className={cn('text-[9px] font-mono truncate', statusStyle.color)}>
              {statusStyle.label}
            </span>
            <div className="ml-auto flex items-center gap-0.5 text-muted">
              <Clock className="w-2.5 h-2.5" />
              <span className="text-[9px] font-mono">{task.hours}h</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
