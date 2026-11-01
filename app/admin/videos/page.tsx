'use client';

import { useState, useEffect } from 'react';
import { VideoUploadForm } from '@/components/admin/video-upload';
import { VideoList } from '@/components/admin/video-list';
import { getAllVideos } from '@/lib/video/video-manager';
import type { Database } from '@/types/database';

type PortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

export default function VideosAdminPage() {
  const [videos, setVideos] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchVideos = async () => {
    setIsLoading(true);
    setError('');

    const result = await getAllVideos();
    if (result.success) {
      setVideos(result.data);
    } else {
      setError(result.error || 'Failed to fetch videos');
    }

    setIsLoading(false);
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
          Video Management
        </h1>
        <p className="text-muted-foreground">
          Manage your portfolio videos and featured reels
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Upload Form */}
        <div className="lg:col-span-1">
          <VideoUploadForm />
        </div>

        {/* Video List */}
        <div className="lg:col-span-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  Videos ({videos.length})
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Manage your uploaded videos
                </p>
              </div>
              <button
                onClick={fetchVideos}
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
              <VideoList videos={videos} onRefresh={fetchVideos} />
            )}
          </div>

          {/* Info Box */}
          <div className="mt-6 rounded-lg bg-blue-500/10 border border-blue-500/30 p-4">
            <h3 className="text-sm font-medium text-blue-600 mb-2">💡 Tip:</h3>
            <ul className="text-xs text-blue-600/80 space-y-1">
              <li>• Videos are automatically featured on the home page in order</li>
              <li>• Use the up/down arrows to reorder featured videos</li>
              <li>• Toggle the eye icon to publish/unpublish videos</li>
              <li>• First 3 published videos appear on home page</li>
              <li>• All videos always appear in portfolio page</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
