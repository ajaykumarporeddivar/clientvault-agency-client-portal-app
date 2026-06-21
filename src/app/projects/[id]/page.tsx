'use client';

import { cn } from '@/lib/utils';
import { projects } from '@/lib/data';
import { useRouter } from 'next/navigation';

export function ProjectPage() {
  const router = useRouter();
  const projectId = router.useParams()?.id;
  const project = projects.find((project) => project.id === projectId);

  if (!project) return <div>Project not found</div>;

  return (
    <div className="bg-zinc-50 p-4">
      <h1 className="font-bold text-zinc-900 tracking-tight text-3xl">
        {project.name}
      </h1>
      <p className="text-zinc-600">
        Client: {project.clientName}
      </p>
      <p className="text-zinc-600">
        Stage: {project.currentStage}
      </p>
      <button
        onClick={() => router.push(`/projects/${project.id}/edit`)}
        className={cn('bg-zinc-900 text-white hover:bg-zinc-700 rounded-lg px-4 py-2')}
      >
        Edit Project
      </button>
    </div>
  );
}