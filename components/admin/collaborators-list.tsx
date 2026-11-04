'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ExternalLink, Edit, Trash2, Plus } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import type { Database } from '@/types/database';

type DbCollaborator = Database['public']['Tables']['collaborators']['Row'];

interface CollaboratorsListProps {
  collaborators: DbCollaborator[];
  onAdd?: () => void;
  onEdit?: (collaborator: DbCollaborator) => void;
  onDelete?: (id: string) => void;
}

export function CollaboratorsList({
  collaborators,
  onAdd,
  onEdit,
  onDelete,
}: CollaboratorsListProps) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this collaborator?')) return;
    setLoading(true);
    try {
      onDelete?.(id);
    } finally {
      setLoading(false);
    }
  };

  if (collaborators.length === 0) {
    return (
      <div className="rounded-lg border border-border/30 bg-muted/30 p-12 text-center">
        <AlertCircle className="h-8 w-8 text-muted-foreground/50 mx-auto mb-3" />
        <p className="text-muted-foreground mb-4">No collaborators added yet.</p>
        {onAdd && (
          <Button onClick={onAdd} size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Collaborator
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Collaborators ({collaborators.length})</h3>
        {onAdd && <Button onClick={onAdd} size="sm" className="gap-2" variant="outline">
          <Plus className="h-4 w-4" />
          Add
        </Button>}
      </div>

      <div className="rounded-lg border border-border/30 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border/30">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Logo</th>
                <th className="text-left px-4 py-3 font-semibold">Company</th>
                <th className="text-left px-4 py-3 font-semibold">Type</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
                <th className="text-left px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {collaborators.map((collaborator, index) => (
                <motion.tr
                  key={collaborator.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="relative h-10 w-10 rounded border border-border/30 overflow-hidden bg-muted/50 flex items-center justify-center">
                      {collaborator.logo_path ? (
                        <Image
                          src={collaborator.logo_path}
                          alt={collaborator.company_name}
                          fill
                          className="object-contain p-1"
                        />
                      ) : (
                        <span className="text-xs font-semibold text-muted-foreground">
                          {collaborator.company_name.charAt(0)}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-foreground">
                        {collaborator.company_name}
                      </p>
                      {collaborator.description && (
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {collaborator.description}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                      {collaborator.collaboration_type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {collaborator.is_active ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-green-500/10 text-green-600 border border-green-500/30">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground border border-border/30">
                        Inactive
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {onEdit && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onEdit(collaborator)}
                          className="h-8 w-8 p-0"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                      {onDelete && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(collaborator.id)}
                          disabled={loading}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
