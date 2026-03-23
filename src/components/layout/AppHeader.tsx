'use client';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { format, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight, CalendarDays, RotateCcw, Shield, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AppHeader() {
  const pathname = usePathname();
  const { user } = useAuthStore();
  const { currentWeekStart, goToNextWeek, goToPrevWeek, goToCurrentWeek, selectedTeamId, teams } = useAppStore();

  const isSchedule = pathname === '/dashboard';
  const isAttendance = pathname === '/dashboard/attendance';
  const pageTitle = isSchedule ? 'Schedule Allocation' : isAttendance ? 'Attendance Tracker' : 'Dashboard';

  const weekEnd = addDays(currentWeekStart, 6);
  const weekLabel = `${format(currentWeekStart, 'MMM d')} – ${format(weekEnd, 'MMM d, yyyy')}`;
  const isCurrentWeek = format(currentWeekStart, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd').slice(0, 8) + '01';

  const selectedTeam = teams.find(t => t.id === selectedTeamId);

  return (
    <header className="h-16 border-b border-border bg-base/80 backdrop-blur-sm flex items-center px-6 gap-4 shrink-0">
      {/* Page title */}
      <div className="flex items-center gap-2.5">
        <CalendarDays className="w-4 h-4 text-cyan" />
        <h2 className="text-sm font-semibold text-text-bright" style={{fontFamily: 'Syne, sans-serif'}}>
          {pageTitle}
        </h2>
        {selectedTeam && (
          <>
            <span className="text-border-bright">/</span>
            <span className="text-xs px-2 py-0.5 rounded-md border" style={{
              borderColor: selectedTeam.color + '40',
              backgroundColor: selectedTeam.color + '15',
              color: selectedTeam.color,
            }}>
              {selectedTeam.icon} {selectedTeam.name}
            </span>
          </>
        )}
      </div>

      {/* Week navigation — only for schedule/attendance */}
      {(isSchedule || isAttendance) && (
        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={goToPrevWeek}
            className="w-7 h-7 rounded-lg border border-border bg-surface hover:border-border-bright hover:bg-elevated flex items-center justify-center transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5 text-text-dim" />
          </button>

          <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg border border-border bg-surface">
            <span className="text-xs font-mono text-text font-medium" style={{fontFamily: 'JetBrains Mono, monospace'}}>
              {weekLabel}
            </span>
          </div>

          <button
            onClick={goToNextWeek}
            className="w-7 h-7 rounded-lg border border-border bg-surface hover:border-border-bright hover:bg-elevated flex items-center justify-center transition-all"
          >
            <ChevronRight className="w-3.5 h-3.5 text-text-dim" />
          </button>

          <button
            onClick={goToCurrentWeek}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-surface hover:border-cyan/30 hover:text-cyan text-xs text-text-dim transition-all"
          >
            <RotateCcw className="w-3 h-3" />
            Today
          </button>
        </div>
      )}

      {/* Spacer */}
      <div className="ml-auto flex items-center gap-3">
        {/* Role badge */}
        <div className={cn(
          'flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border font-medium',
          user?.role === 'admin'
            ? 'bg-cyan/10 border-cyan/30 text-cyan'
            : 'bg-violet/10 border-violet/30 text-violet-bright'
        )}>
          {user?.role === 'admin' ? <Shield className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
          {user?.role === 'admin' ? 'Admin' : 'View Only'}
        </div>

        <div className="h-4 w-px bg-border" />

        <div className="text-xs text-text-dim">
          <span className="text-text">{user?.title}</span>
        </div>
      </div>
    </header>
  );
}
