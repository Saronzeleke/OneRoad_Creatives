'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Trash2, Eye, EyeOff, ArrowUp, ArrowDown, Mail, LinkIcon, Share2 as Twitter, Heart as Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteTeamMember, toggleTeamMemberActive, updateTeamMemberOrder } from '@/lib/team/team-manager';
import type { Database } from '@/types/database';

type TeamMember = Database['public']['Tables']['team_members']['Row'];

interface TeamListProps {
  members: TeamMember[];
  onRefresh: () => void;
}

export function TeamList({ members, onRefresh }: TeamListProps) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isToggling, setIsToggling] = useState<string | null>(null);
  const [isReordering, setIsReordering] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;

    setIsDeleting(id);
    const result = await deleteTeamMember(id);
    setIsDeleting(null);

    if (result.success) {
      onRefresh();
    } else {
      alert('Failed to delete: ' + result.error);
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    setIsToggling(id);
    const result = await toggleTeamMemberActive(id, !isActive);
    setIsToggling(null);

    if (result.success) {
      onRefresh();
    }
  };

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const index = members.findIndex((m) => m.id === id);
    if (index === -1) return;

    const currentOrder = members[index].sort_order ?? 0;
    const newOrder = direction === 'up' ? currentOrder - 1 : currentOrder + 1;

    setIsReordering(id);
    const result = await updateTeamMemberOrder(id, newOrder);
    setIsReordering(null);

    if (result.success) {
      onRefresh();
    }
  };

  if (members.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-12 text-center">
        <p className="text-lg font-medium text-foreground mb-2">No Team Members Yet</p>
        <p className="text-sm text-muted-foreground">
          Add your first team member using the form to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {members.map((member) => (
        <div
          key={member.id}
          className="flex gap-4 rounded-lg border border-border bg-card p-4 hover:border-primary/30 transition-colors"
        >
          {/* Photo */}
          <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted border border-border">
            <Image
              src={member.photo_path}
              alt={member.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{member.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{member.role}</p>

            {member.email && (
              <p className="text-xs text-muted-foreground mt-1">{member.email}</p>
            )}

            {member.bio && (
              <p className="text-sm text-muted-foreground mt-2 line-clamp-1">{member.bio}</p>
            )}

            {/* Social Links */}
            {member.social_links && (
              <div className="flex gap-2 mt-3">
                {Object.entries(member.social_links as Record<string, string>).map(
                  ([platform, url]) => {
                    if (!url) return null;
                    const Icon = platform === 'linkedin' ? LinkIcon : 
                                 platform === 'twitter' ? Twitter :
                                 platform === 'instagram' ? Instagram : null;
                    if (!Icon) return null;

                    return (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 rounded text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </a>
                    );
                  }
                )}
              </div>
            )}
          </div>

          {/* Status Badge */}
          <div className="flex flex-col gap-2 items-end">
            <span
              className={`px-2 py-1 text-xs font-medium rounded-sm ${
                member.is_active
                  ? 'bg-green-500/15 text-green-600 border border-green-500/30'
                  : 'bg-gray-500/15 text-gray-600 border border-gray-500/30'
              }`}
            >
              {member.is_active ? 'Active' : 'Inactive'}
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            {/* Toggle Active */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleToggleActive(member.id, member.is_active)}
              disabled={isToggling === member.id}
              className="w-full"
            >
              {isToggling === member.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : member.is_active ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
            </Button>

            {/* Reorder Up */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleReorder(member.id, 'up')}
              disabled={isReordering === member.id}
              className="w-full"
            >
              {isReordering === member.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              )}
            </Button>

            {/* Reorder Down */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleReorder(member.id, 'down')}
              disabled={isReordering === member.id}
              className="w-full"
            >
              {isReordering === member.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              )}
            </Button>

            {/* Delete */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleDelete(member.id)}
              disabled={isDeleting === member.id}
              className="w-full text-destructive hover:bg-destructive/10"
            >
              {isDeleting === member.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-destructive border-t-transparent" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
