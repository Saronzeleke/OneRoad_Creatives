import { redirect } from 'next/navigation';

export default function AdminDashboard() {
  // Redirect to videos page as the main admin section
  redirect('/admin/videos');
}
