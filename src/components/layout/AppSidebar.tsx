'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { CalendarDays, Clock, Zap, Users, LogOut, ChevronRight } from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';

const NAV = [
  { href: '/dashboard', label: 'Schedule', icon: CalendarDays, description: 'Work allocation' },
  { href: '/dashboard/attendance', label: 'Attendance', icon: Clock, description: 'Time tracking' },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { getTeamsForUser, selectedTeamId, setSelectedTeam } = useAppStore();

  const teams = user ? getTeamsForUser(user.teamIds) : [];

  return (
    <aside className="w-64 shrink-0 border-r border-border flex flex-col h-full bg-base">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan/15 border border-cyan/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-cyan" />
          </div>
          <div>
            <span className="text-lg font-bold text-text-bright" style={{fontFamily: 'Syne, sans-serif'}}>NEXUS</span>
            <p className="text-[10px] text-text-dim font-mono" style={{fontFamily: 'JetBrains Mono, monospace'}}>v2.0.0</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface border border-border">
          <div className="w-8 h-8 rounded-lg bg-cyan/20 border border-cyan/30 flex items-center justify-center text-xs font-bold text-cyan shrink-0">
            {user ? getInitials(user.name) : '??'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-text-bright truncate">{user?.name}</p>
            <p className="text-xs text-muted truncate">{user?.role === 'admin' ? '⚡ Admin' : '👤 Employee'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-4 py-4 space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-muted px-3 mb-2 font-mono">Navigation</p>
        {NAV.map(({ href, label, icon: Icon, description }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group',
                active
                  ? 'bg-cyan/10 border border-cyan/25 text-cyan-bright'
                  : 'text-text-dim hover:bg-surface hover:text-text border border-transparent'
              )}
            >
              <Icon className={cn('w-4 h-4 shrink-0', active ? 'text-cyan' : 'text-muted group-hover:text-text-dim')} />
              <div className="min-w-0 flex-1">
                <span className="font-medium">{label}</span>
                <p className={cn('text-xs', active ? 'text-cyan/60' : 'text-muted')}>{description}</p>
              </div>
              {active && <ChevronRight className="w-3.5 h-3.5 text-cyan/60 shrink-0" />}
            </Link>
          );
        })}
      </nav>

      {/* Teams */}
      {user?.role === 'admin' && teams.length > 0 && (
        <div className="px-4 py-4 border-t border-border">
          <p className="text-[10px] uppercase tracking-widest text-muted px-3 mb-2 font-mono flex items-center gap-1.5">
            <Users className="w-3 h-3" /> My Teams
          </p>
          <div className="space-y-1">
            {teams.map((team) => {
              const active = selectedTeamId === team.id;
              return (
                <button
                  key={team.id}
                  onClick={() => setSelectedTeam(team.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-all',
                    active
                      ? 'bg-surface border border-border-bright text-text-bright'
                      : 'text-text-dim hover:bg-surface border border-transparent'
                  )}
                >
                  <span className="text-base leading-none">{team.icon}</span>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{team.name}</p>
                    <p className="text-xs text-muted">{team.description}</p>
                  </div>
                  {active && (
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0 pulse-dot"
                      style={{ backgroundColor: team.color }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Spacer + Logout */}
      <div className="mt-auto px-4 py-4 border-t border-border">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-text-dim hover:bg-rose/10 hover:text-rose-bright hover:border-rose/20 border border-transparent transition-all group"
        >
          <LogOut className="w-4 h-4 group-hover:text-rose" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
