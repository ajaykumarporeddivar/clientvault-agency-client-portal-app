import { NextApiRequest, NextApiResponse } from 'next';
import { projects } from '@/lib/data';

export async function GET(request: NextApiRequest, response: NextApiResponse) {
  return response.json(projects);
}

export async function POST(request: NextApiRequest, response: NextApiResponse) {
  const { name, description } = request.body;
  const newProject = { id: projects.length + 1, name, description, stages: [], deliverables: [] };
  projects.push(newProject);
  return response.json(newProject);
}