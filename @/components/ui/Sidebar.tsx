'use client';
import { clsx } from 'clsx';
import { Lucide } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="bg-zinc-900 text-zinc-100 py-4 w-64">
      <nav>
        <ul className="space-y-2">
          <li>
            <a href="#" className="text-zinc-100 hover:text-white">
              <Lucide icon="layout-grid" className="mr-2" />
              Client Projects
            </a>
          </li>
          <li>
            <a href="#" className="text-zinc-100 hover:text-white">
              <Lucide icon="file-text" className="mr-2" />
              Deliverable Review
            </a>
          </li>
          <li>
            <a href="#" className="text-zinc-100 hover:text-white">
              <Lucide icon="mail" className="mr-2" />
              Weekly Reports
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}