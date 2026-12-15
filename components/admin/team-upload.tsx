'use client';

import { useState } from 'react';
import { Upload, X, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { addTeamMember } from '@/lib/team/team-manager';

export function TeamUploadForm() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [photoPath, setPhotoPath] = useState('');
  const [email, setEmail] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [twitter, setTwitter] = useState('');
  const [instagram, setInstagram] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !role || !photoPath) {
      setError('Please fill in all required fields');
      return;
    }

    setIsLoading(true);

    try {
      const socialLinks: Record<string, string> = {};
      if (linkedin) socialLinks.linkedin = linkedin;
      if (twitter) socialLinks.twitter = twitter;
      if (instagram) socialLinks.instagram = instagram;

      const result = await addTeamMember(
        name,
        role,
        photoPath,
        bio || undefined,
        email || undefined,
        Object.keys(socialLinks).length > 0 ? socialLinks : undefined
      );

      if (result.success) {
        setSuccess('Team member added successfully!');
        setName('');
        setRole('');
        setBio('');
        setPhotoPath('');
        setEmail('');
        setLinkedin('');
        setTwitter('');
        setInstagram('');
      } else {
        setError(result.error || 'Failed to add team member');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-6 text-2xl font-bold">Add Team Member</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Full Name *
          </label>
          <Input
            type="text"
            placeholder="e.g., Nathan Seyoum"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Role/Title *
          </label>
          <Input
            type="text"
            placeholder="e.g., CEO & Founder"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Bio
          </label>
          <Textarea
            placeholder="Short biography..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="min-h-24"
            disabled={isLoading}
          />
        </div>

        {/* Photo Path */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Photo URL *
          </label>
          <Input
            type="text"
            placeholder="e.g., /images/team/nathan.jpg or https://..."
            value={photoPath}
            onChange={(e) => setPhotoPath(e.target.value)}
            className="font-mono text-xs"
            disabled={isLoading}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Can be local path (/images/...) or full URL (https://...)
          </p>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Email
          </label>
          <Input
            type="email"
            placeholder="e.g., nathan@oneroad.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
          />
        </div>

        {/* Social Links */}
        <div className="border-t border-border pt-4">
          <h3 className="text-sm font-semibold mb-4">Social Links (Optional)</h3>

          <div className="space-y-3">
            <Input
              type="url"
              placeholder="LinkedIn URL"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              disabled={isLoading}
            />
            <Input
              type="url"
              placeholder="Twitter URL"
              value={twitter}
              onChange={(e) => setTwitter(e.target.value)}
              disabled={isLoading}
            />
            <Input
              type="url"
              placeholder="Instagram URL"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex gap-3 rounded-lg bg-destructive/10 border border-destructive/30 p-4">
            <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="flex gap-3 rounded-lg bg-green-500/10 border border-green-500/30 p-4">
            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-500">{success}</p>
          </div>
        )}

        {/* Submit */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isLoading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent mr-2" />
              Adding...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 mr-2" />
              Add Team Member
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
