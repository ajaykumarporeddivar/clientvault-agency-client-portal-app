import { NextApiRequest, NextApiResponse } from 'next';
import { projects } from '@/lib/data';

export async function GET(request: NextApiRequest, response: NextApiResponse) {
  const projectId = request.query.projectId;
  const project = projects.find((project) => project.id === parseInt(projectId as string));
  if (!project) return response.status(404).json({ message: 'Project not found' });
  return response.json({ message: 'Weekly report for project ' + project.name });
}