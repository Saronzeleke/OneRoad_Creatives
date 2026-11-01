'use client';

import { useState } from 'react';
import { Upload, X, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { addVideo } from '@/lib/video/video-manager';

const CATEGORIES = ['Wedding', 'Event', 'Graduation', 'Corporate', 'Commercial', 'Other'];

export function VideoUploadForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoPath, setVideoPath] = useState('');
  const [posterPath, setPosterPath] = useState('');
  const [category, setCategory] = useState('Event');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!title || !videoPath || !posterPath) {
      setError('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      const result = await addVideo(
        title,
        description,
        videoPath,
        posterPath,
        category
      );

      if (result.success) {
        setSuccess('Video added successfully!');
        setTitle('');
        setDescription('');
        setVideoPath('');
        setPosterPath('');
        setCategory('Event');
      } else {
        setError(result.error || 'Failed to add video');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-6 text-2xl font-bold">Add Video to Portfolio</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Video Title *
          </label>
          <Input
            type="text"
            placeholder="e.g., Wedding Highlights 2024"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full"
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground mt-1">
            This will appear as the title in portfolio and featured section
          </p>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Description
          </label>
          <Textarea
            placeholder="Add a description for this video..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full min-h-24"
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Shown in lightbox modal when video is clicked
          </p>
        </div>

        {/* Video Path */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Video Path (URL) *
          </label>
          <Input
            type="text"
            placeholder="e.g., /videos/my-video.mp4"
            value={videoPath}
            onChange={(e) => setVideoPath(e.target.value)}
            className="w-full font-mono text-xs"
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Path to video file (should be in /public/videos/ directory)
          </p>
        </div>

        {/* Poster Image Path */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Poster Image Path *
          </label>
          <Input
            type="text"
            placeholder="e.g., /images/poster.jpg"
            value={posterPath}
            onChange={(e) => setPosterPath(e.target.value)}
            className="w-full font-mono text-xs"
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Thumbnail image shown before video plays (should be in /public/images/)
          </p>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex gap-3 rounded-lg bg-destructive/10 border border-destructive/30 p-4">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-destructive">{error}</p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="flex gap-3 rounded-lg bg-green-500/10 border border-green-500/30 p-4">
            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-green-500">{success}</p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isLoading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" />
              Adding Video...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 mr-2" />
              Add Video to Portfolio
            </>
          )}
        </Button>
      </form>

      {/* Note */}
      <div className="mt-8 rounded-lg bg-muted p-4">
        <h3 className="text-sm font-medium text-foreground mb-2">📝 Note:</h3>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Videos must be uploaded to <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs">/public/videos/</code></li>
          <li>• Poster images must be in <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs">/public/images/</code></li>
          <li>• Supported video formats: MP4, WebM, MOV</li>
          <li>• Recommended poster format: JPEG or WebP</li>
          <li>• Videos added here will appear in portfolio and can be featured on home page</li>
        </ul>
      </div>
    </div>
  );
}
