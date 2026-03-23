'use client';
import { useMemo } from 'react';
import { format, addDays } from 'date-fns';
import { useAppStore } from '@/store/appStore';
import { cn, STATUS_STYLES, PRIORITY_STYLES, TASK_COLOR_MAP, getInitials } from '@/lib/utils';
import { X, Briefcase, Clock, CheckCircle, AlertTriangle, ExternalLink, Tag } from 'lucide-react';
import { Task } from '@/types';

interface Props {
  employeeId: string;
  onClose: () => void;
}

const STATUS_ORDER: Task['status'][] = ['in-progress', 'planned', 'review', 'blocked', 'completed'];

export default function EmployeeSidebar({ employeeId, onClose }: Props) {
  const { getEmployeeById, tasks, currentWeekStart } = useAppStore();
  const employee = getEmployeeById(employeeId);

  const weekDates = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => format(addDays(currentWeekStart, i), 'yyyy-MM-dd')),
    [currentWeekStart]
  );

  const weekTasks = useMemo(() =>
    tasks
      .filter((t) => t.employeeId === employeeId && weekDates.includes(t.date))
      .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status)),
    [tasks, employeeId, weekDates]
  );

  const totalHours = weekTasks.reduce((sum, t) => sum + t.hours, 0);
  const completedCount = weekTasks.filter((t) => t.status === 'completed').length;
  const blockedCount = weekTasks.filter((t) => t.status === 'blocked').length;
  const inProgressCount = weekTasks.filter((t) => t.status === 'in-progress').length;

  if (!employee) return null;

  const tasksByDate = weekDates.reduce((acc, date) => {
    const dayTasks = weekTasks.filter((t) => t.date === date);
    if (dayTasks.length > 0) acc[date] = dayTasks;
    return acc;
  }, {} as Record<string, Task[]>);

  return (
    <aside className="w-96 shrink-0 border-l border-border bg-base flex flex-col h-full animate-slide-in-right overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border bg-surface/50">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-xl bg-cyan/15 border border-cyan/30 flex items-center justify-center text-sm font-bold text-cyan shrink-0">
            {getInitials(employee.name)}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-text-bright" style={{fontFamily: 'Syne, sans-serif'}}>
              {employee.name}
            </h3>
            <p className="text-xs text-text-dim">{employee.title}</p>
            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
              {employee.skills.slice(0, 3).map((skill) => (
                <span key={skill} className="text-[10px] px-2 py-0.5 bg-surface border border-border rounded-md text-text-dim">
                  {skill}
                </span>
              ))}
              {employee.skills.length > 3 && (
                <span className="text-[10px] text-muted">+{employee.skills.length - 3}</span>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg border border-border bg-surface hover:bg-elevated hover:border-border-bright flex items-center justify-center transition-all shrink-0"
          >
            <X className="w-3.5 h-3.5 text-text-dim" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mt-4">
          {[
            { label: 'Tasks', value: weekTasks.length, icon: Briefcase, color: 'text-cyan' },
            { label: 'Hours', value: `${totalHours}h`, icon: Clock, color: 'text-violet-bright' },
            { label: 'Done', value: completedCount, icon: CheckCircle, color: 'text-emerald-bright' },
            { label: 'Blocked', value: blockedCount, icon: AlertTriangle, color: 'text-rose-bright' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-surface border border-border rounded-xl p-2 text-center">
              <Icon className={cn('w-3.5 h-3.5 mx-auto mb-1', color)} />
              <p className="text-sm font-bold text-text-bright">{value}</p>
              <p className="text-[10px] text-muted">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {weekTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-center">
            <Briefcase className="w-8 h-8 text-muted mb-3" />
            <p className="text-sm text-text-dim">No tasks this week</p>
          </div>
        ) : (
          <div className="space-y-4">
            {weekDates.map((date) => {
              const dayTasks = tasksByDate[date];
              if (!dayTasks) return null;
              return (
                <div key={date}>
                  <p className="text-[10px] uppercase tracking-widest text-muted font-mono mb-2 px-1">
                    {format(new Date(date + 'T00:00:00'), 'EEEE, MMM d')}
                  </p>
                  <div className="space-y-2">
                    {dayTasks.map((task) => (
                      <TaskDetailCard key={task.id} task={task} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}

function TaskDetailCard({ task }: { task: Task }) {
  const colorStyles = TASK_COLOR_MAP[task.color] || TASK_COLOR_MAP.cyan;
  const statusStyle = STATUS_STYLES[task.status];
  const priorityStyle = PRIORITY_STYLES[task.priority];

  return (
    <div className={cn(
      'rounded-xl border p-3.5 transition-all',
      colorStyles.bg,
      colorStyles.border
    )}>
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <p className={cn('text-sm font-semibold leading-tight', colorStyles.text)}>
            {task.title}
          </p>
          <p className="text-xs text-muted mt-0.5">{task.projectName}</p>
        </div>
      </div>

      <p className="text-xs text-text-dim mt-2 leading-relaxed">{task.description}</p>

      {/* Tags */}
      {task.tags.length > 0 && (
        <div className="flex items-center gap-1 mt-2 flex-wrap">
          <Tag className="w-2.5 h-2.5 text-muted" />
          {task.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-surface/60 border border-border rounded text-muted">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-border/50">
        {/* Status */}
        <div className="flex items-center gap-1">
          <div className={cn('w-1.5 h-1.5 rounded-full', statusStyle.dot)} />
          <span className={cn('text-[10px] font-medium', statusStyle.color)}>{statusStyle.label}</span>
        </div>

        {/* Priority */}
        <span className={cn('text-[10px] font-medium px-1.5 py-0.5 rounded', priorityStyle.bg, priorityStyle.color)}>
          {priorityStyle.label}
        </span>

        {/* Hours */}
        <div className="ml-auto flex items-center gap-1 text-muted">
          <Clock className="w-2.5 h-2.5" />
          <span className="text-[10px] font-mono">{task.hours}h</span>
        </div>
      </div>
    </div>
  );
}
