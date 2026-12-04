'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface PricingPackage {
  id: string;
  service_name: string;
  base_price: number;
  display_label: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export default function PricingManagementPage() {
  const [packages, setPackages] = useState<PricingPackage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    service_name: '',
    base_price: 0,
    display_label: '',
    is_active: true,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch packages on mount
  useEffect(() => {
    fetchPackages();
  }, []);

  async function fetchPackages() {
    try {
      setIsLoading(true);
      const response = await fetch('/api/pricing');
      if (!response.ok) throw new Error('Failed to fetch pricing');
      const data = await response.json();
      setPackages(data.data || []);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load pricing');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleUpdate(id: string) {
    if (!editForm.service_name || editForm.base_price < 0) {
      setError('Service name and valid price are required');
      return;
    }

    try {
      setIsSaving(true);
      const response = await fetch('/api/pricing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': process.env.NEXT_PUBLIC_ADMIN_KEY || '',
        },
        body: JSON.stringify(editForm),
      });

      if (!response.ok) throw new Error('Failed to update pricing');

      setSuccess('Pricing updated successfully');
      setIsEditing(null);
      await fetchPackages();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this package?')) return;

    try {
      setIsSaving(true);
      const pkg = packages.find((p) => p.id === id);
      if (!pkg) return;

      const response = await fetch('/api/pricing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': process.env.NEXT_PUBLIC_ADMIN_KEY || '',
        },
        body: JSON.stringify({
          ...pkg,
          is_active: false,
        }),
      });

      if (!response.ok) throw new Error('Failed to delete package');

      setSuccess('Package deactivated');
      await fetchPackages();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setIsSaving(false);
    }
  }

  function startEdit(pkg: PricingPackage) {
    setIsEditing(pkg.id);
    setEditForm({
      service_name: pkg.service_name,
      base_price: pkg.base_price,
      display_label: pkg.display_label,
      is_active: pkg.is_active,
    });
    setError('');
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
            Pricing Management
          </h1>
          <p className="text-muted-foreground">Loading packages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-2">
          Pricing Management
        </h1>
        <p className="text-muted-foreground">
          Manage your photography service packages and pricing
        </p>
      </div>

      {/* Alerts */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm font-medium"
        >
          {error}
        </motion.div>
      )}

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-700 text-sm font-medium"
        >
          {success}
        </motion.div>
      )}

      {/* Packages Grid */}
      <div className="grid gap-6 mb-8">
        {packages.map((pkg) => (
          <Card key={pkg.id} className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  {isEditing === pkg.id ? (
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm font-semibold">Service Name</Label>
                        <Input
                          value={editForm.service_name}
                          onChange={(e) =>
                            setEditForm({ ...editForm, service_name: e.target.value })
                          }
                          className="mt-1"
                          disabled={isSaving}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-semibold">Base Price ($)</Label>
                          <Input
                            type="number"
                            value={editForm.base_price}
                            onChange={(e) =>
                              setEditForm({ ...editForm, base_price: Number(e.target.value) })
                            }
                            className="mt-1"
                            disabled={isSaving}
                            min="0"
                          />
                        </div>

                        <div>
                          <Label className="text-sm font-semibold">Active</Label>
                          <select
                            value={editForm.is_active ? 'true' : 'false'}
                            onChange={(e) =>
                              setEditForm({ ...editForm, is_active: e.target.value === 'true' })
                            }
                            className="mt-1 w-full px-3 py-2 rounded-md border border-border bg-input text-foreground"
                            disabled={isSaving}
                          >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-semibold">Display Label</Label>
                        <Input
                          value={editForm.display_label}
                          onChange={(e) =>
                            setEditForm({ ...editForm, display_label: e.target.value })
                          }
                          className="mt-1"
                          disabled={isSaving}
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleUpdate(pkg.id)}
                          disabled={isSaving}
                          className="flex-1 bg-primary hover:bg-primary/90"
                        >
                          <Check className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                        <Button
                          onClick={() => setIsEditing(null)}
                          variant="outline"
                          disabled={isSaving}
                          className="flex-1"
                        >
                          <X className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <CardTitle className="text-2xl">{pkg.service_name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">{pkg.display_label}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Base Price</p>
                          <p className="text-xl font-bold text-primary">${pkg.base_price}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Status</p>
                          <p className={`text-sm font-semibold ${pkg.is_active ? 'text-green-600' : 'text-red-600'}`}>
                            {pkg.is_active ? 'Active' : 'Inactive'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {isEditing !== pkg.id && (
                  <div className="flex gap-2">
                    <Button
                      onClick={() => startEdit(pkg)}
                      variant="outline"
                      size="sm"
                      disabled={isEditing !== null}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(pkg.id)}
                      variant="outline"
                      size="sm"
                      disabled={isEditing !== null}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {packages.length === 0 && (
        <Card className="border-border bg-card">
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No pricing packages found</p>
            <p className="text-sm text-muted-foreground">
              Run the initial setup script to create pricing packages
            </p>
          </CardContent>
        </Card>
      )}

      {/* Info Section */}
      <Card className="border-border bg-card mt-8">
        <CardHeader>
          <CardTitle>Setup Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>
            Pricing packages are managed through this admin interface. Changes take effect immediately on the booking page.
          </p>
          <p>
            To add new packages or perform initial setup, use the Supabase SQL editor with the provided migration script.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
