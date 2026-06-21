'use client';
import { AppShell } from '@/components/ui/AppShell';
import { projects } from '@/lib/data';

export default function DeliverableReviewPage() {
  return (
    <AppShell>
      <h1 className="text-lg font-bold">Deliverable Review</h1>
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h2 className="text-lg font-bold">{project.name}</h2>
            <ul>
              {project.deliverables.map((deliverable) => (
                <li key={deliverable.id}>
                  <h3 className="text-lg font-bold">{deliverable.name}</h3>
                  <p>Stage: {deliverable.stageId}</p>
                  <p>Approved: {deliverable.approved ? 'Yes' : 'No'}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}