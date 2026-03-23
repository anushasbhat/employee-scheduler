'use client';
import { useState, useMemo } from 'react';
import { format, addDays, isToday, isBefore, startOfDay } from 'date-fns';
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { Task } from '@/types';
import { cn, isPastDate, isCurrentDay } from '@/lib/utils';
import ScheduleCell from './ScheduleCell';
import TaskCard from './TaskCard';
import EmployeeRow from './EmployeeRow';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function WeeklyScheduleGrid() {
  const { user } = useAuthStore();
  const { currentWeekStart, tasks, selectedTeamId, getEmployeesForTeam, moveTask, setSelectedEmployee } = useAppStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const isAdmin = user?.role === 'admin';

  const weekDays = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i)),
    [currentWeekStart]
  );

  const employees = selectedTeamId ? getEmployeesForTeam(selectedTeamId) : [];

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const tasksByEmployeeAndDate = useMemo(() => {
    const map: Record<string, Record<string, Task[]>> = {};
    employees.forEach((emp) => {
      map[emp.id] = {};
      weekDays.forEach((day) => {
        const dateStr = format(day, 'yyyy-MM-dd');
        map[emp.id][dateStr] = tasks.filter(
          (t) => t.employeeId === emp.id && t.date === dateStr
        );
      });
    });
    return map;
  }, [employees, weekDays, tasks]);

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id);
    setActiveTask(task || null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
    const { active, over } = event;
    if (!over || !isAdmin) return;

    const taskId = active.id as string;
    const [employeeId, dateStr] = (over.id as string).split('||');

    // Prevent dropping on past dates
    if (isPastDate(dateStr) && !isCurrentDay(dateStr)) return;

    const task = tasks.find((t) => t.id === taskId);
    if (!task || (task.employeeId === employeeId && task.date === dateStr)) return;

    moveTask(taskId, dateStr, employeeId);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="h-full overflow-auto">
        <div className="calendar-grid min-w-[1100px]">
          {/* ── Header Row ── */}
          <div className="sticky top-0 z-20 bg-base border-b border-r border-border px-5 py-4 flex items-end">
            <span className="text-xs text-muted font-mono uppercase tracking-widest">Team</span>
          </div>
          {weekDays.map((day, i) => {
            const dateStr = format(day, 'yyyy-MM-dd');
            const today = isToday(day);
            const past = isBefore(startOfDay(day), startOfDay(new Date())) && !today;
            const isWeekend = i >= 5;
            return (
              <div
                key={dateStr}
                className={cn(
                  'sticky top-0 z-20 border-b border-r border-border px-3 py-3 text-center',
                  today ? 'bg-cyan/8' : isWeekend ? 'bg-void/60' : 'bg-base'
                )}
              >
                <p className={cn(
                  'text-[10px] uppercase tracking-widest font-mono mb-1',
                  today ? 'text-cyan' : 'text-muted'
                )}>
                  {DAY_LABELS[i]}
                </p>
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mx-auto',
                  today
                    ? 'bg-cyan text-void shadow-glow-cyan'
                    : past
                    ? 'text-muted'
                    : isWeekend
                    ? 'text-border-bright'
                    : 'text-text-bright'
                )}>
                  {format(day, 'd')}
                </div>
                {today && (
                  <div className="mt-1 text-[9px] text-cyan font-mono uppercase tracking-widest">Today</div>
                )}
              </div>
            );
          })}

          {/* ── Employee Rows ── */}
          {employees.map((employee) => (
            <EmployeeRow
              key={employee.id}
              employee={employee}
              weekDays={weekDays}
              tasksByDate={tasksByEmployeeAndDate[employee.id] || {}}
              isAdmin={isAdmin}
              onEmployeeClick={() => setSelectedEmployee(employee.id)}
            />
          ))}
        </div>
      </div>

      {/* Drag overlay */}
      <DragOverlay dropAnimation={null}>
        {activeTask ? (
          <div className="task-card-dragging">
            <TaskCard task={activeTask} isDragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
