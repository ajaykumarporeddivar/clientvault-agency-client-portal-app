import { NextApiRequest, NextApiResponse } from 'next';
import { projects } from '@/lib/data';

export async function GET({}: NextApiRequest, res: NextApiResponse) {
  return res.status(200).json(projects);
}

export async function POST({ body }: NextApiRequest, res: NextApiResponse) {
  const newProject: Project = body;
  projects.push(newProject);
  return res.status(201).json(newProject);
}