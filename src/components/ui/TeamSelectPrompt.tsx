'use client';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { Users, ArrowRight } from 'lucide-react';

export default function TeamSelectPrompt() {
  const { user } = useAuthStore();
  const { getTeamsForUser, setSelectedTeam } = useAppStore();
  const teams = user ? getTeamsForUser(user.teamIds) : [];

  return (
    <div className="flex-1 flex items-center justify-center h-full p-8">
      <div className="max-w-lg w-full animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-cyan/10 border border-cyan/25 flex items-center justify-center mx-auto mb-4">
            <Users className="w-7 h-7 text-cyan" />
          </div>
          <h2 className="text-2xl font-bold text-text-bright mb-2" style={{fontFamily: 'Syne, sans-serif'}}>
            Select a Team
          </h2>
          <p className="text-text-dim text-sm">
            Choose which team's schedule you'd like to view
          </p>
        </div>

        {/* Teams grid */}
        <div className="grid gap-3">
          {teams.map((team) => (
            <button
              key={team.id}
              onClick={() => setSelectedTeam(team.id)}
              className="group w-full flex items-center gap-4 p-5 rounded-2xl bg-surface border border-border hover:border-border-bright hover:bg-elevated transition-all text-left"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ backgroundColor: team.color + '20', border: `1px solid ${team.color}40` }}
              >
                {team.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-text-bright group-hover:text-white transition-colors">
                  {team.name}
                </h3>
                <p className="text-sm text-text-dim">{team.description}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted group-hover:text-text-dim group-hover:translate-x-1 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
