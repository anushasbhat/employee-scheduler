'use client';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import TeamSelectPrompt from '@/components/ui/TeamSelectPrompt';
import WeeklyScheduleGrid from '@/components/schedule/WeeklyScheduleGrid';
import EmployeeSidebar from '@/components/schedule/EmployeeSidebar';

export default function SchedulePage() {
  const { user } = useAuthStore();
  const { selectedTeamId, getTeamsForUser, setSelectedTeam, selectedEmployeeId, setSelectedEmployee } = useAppStore();

  // Auto-select first team if only one
  useEffect(() => {
    if (user && !selectedTeamId) {
      const teams = getTeamsForUser(user.teamIds);
      if (teams.length === 1) setSelectedTeam(teams[0].id);
    }
  }, [user, selectedTeamId, getTeamsForUser, setSelectedTeam]);

  if (!selectedTeamId) {
    return <TeamSelectPrompt />;
  }

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-hidden">
        <WeeklyScheduleGrid />
      </div>
      {selectedEmployeeId && (
        <EmployeeSidebar
          employeeId={selectedEmployeeId}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
}
