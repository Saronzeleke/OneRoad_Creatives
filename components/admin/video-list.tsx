'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, Trash2, Eye, EyeOff, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { deleteVideo, toggleVideoPublished, updateVideoOrder } from '@/lib/video/video-manager';
import type { Database } from '@/types/database';

type PortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

interface VideoListProps {
  videos: PortfolioItem[];
  onRefresh: () => void;
}

export function VideoList({ videos, onRefresh }: VideoListProps) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isToggling, setIsToggling] = useState<string | null>(null);
  const [isReordering, setIsReordering] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this video?')) return;

    setIsDeleting(id);
    const result = await deleteVideo(id);
    setIsDeleting(null);

    if (result.success) {
      onRefresh();
    } else {
      alert('Failed to delete video: ' + result.error);
    }
  };

  const handleTogglePublished = async (id: string, isPublished: boolean) => {
    setIsToggling(id);
    const result = await toggleVideoPublished(id, !isPublished);
    setIsToggling(null);

    if (result.success) {
      onRefresh();
    } else {
      alert('Failed to update video: ' + result.error);
    }
  };

  const handleReorder = async (id: string, direction: 'up' | 'down') => {
    const videoIndex = videos.findIndex((v) => v.id === id);
    if (videoIndex === -1) return;

    const currentOrder = videos[videoIndex].sort_order ?? 0;
    const newOrder = direction === 'up' ? currentOrder - 1 : currentOrder + 1;

    setIsReordering(id);
    const result = await updateVideoOrder(id, newOrder);
    setIsReordering(null);

    if (result.success) {
      onRefresh();
    }
  };

  if (videos.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card p-12 text-center">
        <Play className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-lg font-medium text-foreground mb-2">No Videos Yet</p>
        <p className="text-sm text-muted-foreground">
          Add your first video using the form above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {videos.map((video) => (
        <div
          key={video.id}
          className="flex gap-4 rounded-lg border border-border bg-card p-4 hover:border-primary/30 transition-colors"
        >
          {/* Thumbnail */}
          <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            {video.video_poster_path || video.image_path ? (
              <Image
                src={video.video_poster_path || video.image_path || ''}
                alt={video.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <Play className="h-6 w-6 text-muted-foreground" />
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Play className="h-6 w-6 text-white fill-white" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-foreground">{video.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {video.category} • {new Date(video.created_at).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`px-2 py-1 text-xs font-medium rounded-sm ${
                  video.is_published
                    ? 'bg-green-500/15 text-green-600 border border-green-500/30'
                    : 'bg-gray-500/15 text-gray-600 border border-gray-500/30'
                }`}
              >
                {video.is_published ? 'Published' : 'Draft'}
              </span>
            </div>
            {video.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {video.description}
              </p>
            )}
            <div className="text-xs text-muted-foreground mt-2 font-mono break-all">
              {video.media_path}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            {/* Toggle Published */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleTogglePublished(video.id, video.is_published)}
              disabled={isToggling === video.id}
              className="w-full"
              title={video.is_published ? 'Unpublish' : 'Publish'}
            >
              {isToggling === video.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : video.is_published ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
            </Button>

            {/* Reorder Up */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleReorder(video.id, 'up')}
              disabled={isReordering === video.id}
              className="w-full"
              title="Move up"
            >
              {isReordering === video.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : (
                <ArrowUp className="h-4 w-4" />
              )}
            </Button>

            {/* Reorder Down */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleReorder(video.id, 'down')}
              disabled={isReordering === video.id}
              className="w-full"
              title="Move down"
            >
              {isReordering === video.id ? (
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              )}
            </Button>

            {/* Delete */}
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleDelete(video.id)}
              disabled={isDeleting === video.id}
              className="w-full text-destructive hover:bg-destructive/10"
              title="Delete"
            >
              {isDeleting === video.id ? (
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
