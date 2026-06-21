'use client';

import { projects } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function ClientProjectsPage() {
  return (
    <div className="bg-zinc-50 text-zinc-600">
      <h2 className="text-2xl font-bold mb-4">Client Projects</h2>
      <ul className="space-y-4">
        {projects.map((project) => (
          <li key={project.id} className="bg-white border border-zinc-200 rounded-xl shadow-sm p-4">
            <h3 className="text-xl font-bold">{project.name}</h3>
            <p>Client: {project.clientName}</p>
            <p>Stage: {project.currentStage}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}