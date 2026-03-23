'use client';
import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import TeamSelectPrompt from '@/components/ui/TeamSelectPrompt';
import WeeklyAttendanceGrid from '@/components/attendance/WeeklyAttendanceGrid';
import AttendanceStats from '@/components/attendance/AttendanceStats';
import AttendanceSidebar from '@/components/attendance/AttendanceSidebar';

export default function AttendancePage() {
  const { user } = useAuthStore();
  const { selectedTeamId, getTeamsForUser, setSelectedTeam, selectedEmployeeId, setSelectedEmployee } = useAppStore();

  useEffect(() => {
    if (user && !selectedTeamId) {
      const teams = getTeamsForUser(user.teamIds);
      if (teams.length === 1) setSelectedTeam(teams[0].id);
    }
  }, [user, selectedTeamId, getTeamsForUser, setSelectedTeam]);

  if (!selectedTeamId) return <TeamSelectPrompt />;

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-hidden flex flex-col">
        <AttendanceStats />
        <div className="flex-1 overflow-auto">
          <WeeklyAttendanceGrid />
        </div>
      </div>
      {selectedEmployeeId && (
        <AttendanceSidebar
          employeeId={selectedEmployeeId}
          onClose={() => setSelectedEmployee(null)}
        />
      )}
    </div>
  );
}
