import { requireAdmin } from '@/lib/auth/auth-helpers';
import { redirect } from 'next/navigation';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Admin Dashboard | OneRoad Studio',
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  // Protect all admin routes
  await requireAdmin();

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card">
          <div className="flex h-16 items-center border-b border-border px-6">
            <h1 className="text-lg font-bold tracking-tight text-foreground">
              Admin
            </h1>
          </div>

          <nav className="space-y-1 p-4">
            {[
              {
                href: '/admin/videos',
                label: 'Videos',
                icon: '🎬',
              },
              {
                href: '/admin/portfolio',
                label: 'Portfolio',
                icon: '🖼️',
              },
              {
                href: '/admin/services',
                label: 'Services',
                icon: '✨',
              },
              {
                href: '/admin/bookings',
                label: 'Bookings',
                icon: '📅',
              },
              {
                href: '/admin/inquiries',
                label: 'Inquiries',
                icon: '💬',
              },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                <span>{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
