'use client';
import { AppShell } from '@/components/ui/AppShell';
import { projects } from '@/lib/data';

export default function WeeklyReportsPage() {
  return (
    <AppShell>
      <h1 className="text-lg font-bold">Weekly Reports</h1>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h2 className="text-lg font-bold">{project.name}</h2>
            <p>Weekly Report</p>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}