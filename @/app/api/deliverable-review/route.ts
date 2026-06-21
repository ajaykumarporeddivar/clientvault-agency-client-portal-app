import { NextApiRequest, NextApiResponse } from 'next';
import { projects } from '@/lib/data';

export async function GET(request: NextApiRequest, response: NextApiResponse) {
  const projectId = request.query.projectId;
  const project = projects.find((project) => project.id === parseInt(projectId as string));
  if (!project) return response.status(404).json({ message: 'Project not found' });
  return response.json(project.deliverables);
}

export async function POST(request: NextApiRequest, response: NextApiResponse) {
  const { projectId, name, stageId } = request.body;
  const project = projects.find((project) => project.id === parseInt(projectId));
  if (!project) return response.status(404).json({ message: 'Project not found' });
  const newDeliverable = { id: project.deliverables.length + 1, name, stageId, approved: false };
  project.deliverables.push(newDeliverable);
  return response.json(newDeliverable);
}