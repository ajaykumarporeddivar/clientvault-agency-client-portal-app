'use client';

import { cn } from '@/lib/utils';
import { projects } from '@/lib/data';
import { useRouter } from 'next/navigation';

export function EditProjectPage() {
  const router = useRouter();
  const projectId = router.useParams()?.id;
  const project = projects.find((project) => project.id === projectId);

  if (!project) return <div>Project not found</div>;

  return (
    <div className="bg-zinc-50 p-4">
      <h1 className="font-bold text-zinc-900 tracking-tight text-3xl">
        Edit {project.name}
      </h1>
      <form>
        <label>
          Name:
          <input
            type="text"
            value={project.name}
            onChange={(e) => {
              // Update project name
            }}
            className="bg-white border border-zinc-200 rounded-md p-2"
          />
        </label>
        <label>
          Client:
          <input
            type="text"
            value={project.clientName}
            onChange={(e) => {
              // Update client name
            }}
            className="bg-white border border-zinc-200 rounded-md p-2"
          />
        </label>
        <label>
          Stage:
          <select
            value={project.currentStage}
            onChange={(e) => {
              // Update project stage
            }}
            className="bg-white border border-zinc-200 rounded-md p-2"
          >
            <option value="Discovery">Discovery</option>
            <option value="Design">Design</option>
            <option value="Development">Development</option>
            <option value="Review">Review</option>
            <option value="Live">Live</option>
          </select>
        </label>
        <button
          type="submit"
          className={cn('bg-zinc-900 text-white hover:bg-zinc-700 rounded-lg px-4 py-2')}
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}