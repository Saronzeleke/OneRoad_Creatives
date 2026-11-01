'use client';

import { useState, useEffect } from 'react';
import { TeamUploadForm } from '@/components/admin/team-upload';
import { TeamList } from '@/components/admin/team-list';
import { getAllTeamMembersAdmin } from '@/lib/team/team-manager';
import type { Database } from '@/types/database';

type TeamMember = Database['public']['Tables']['team_members']['Row'];

export default function TeamAdminPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMembers = async () => {
    setIsLoading(true);
    setError('');

    const result = await getAllTeamMembersAdmin();
    if (result.success) {
      setMembers(result.data);
    } else {
      setError(result.error || 'Failed to fetch team members');
    }

    setIsLoading(false);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
          Team Management
        </h1>
        <p className="text-muted-foreground">
          Manage your team members and featured profiles
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Upload Form */}
        <div className="lg:col-span-1">
          <TeamUploadForm />
        </div>

        {/* Team List */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  Team Members ({members.length})
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Manage your team profiles
                </p>
              </div>
              <button
                onClick={fetchMembers}
                disabled={isLoading}
                className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium disabled:opacity-50"
              >
                {isLoading ? '⟳ Refreshing...' : '⟳ Refresh'}
              </button>
            </div>

            {error && (
              <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-4 mb-6">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              </div>
            ) : (
              <TeamList members={members} onRefresh={fetchMembers} />
            )}
          </div>

          {/* Info Box */}
          <div className="mt-6 rounded-lg bg-blue-500/10 border border-blue-500/30 p-4">
            <h3 className="text-sm font-medium text-blue-600 mb-2">💡 Tips:</h3>
            <ul className="text-xs text-blue-600/80 space-y-1">
              <li>• Use up/down arrows to reorder team members on the main page</li>
              <li>• Toggle eye icon to show/hide members from public view</li>
              <li>• Photo URLs can be local paths or full URLs</li>
              <li>• Social links display when hovering over photos</li>
              <li>• First member appears first on /team page</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
