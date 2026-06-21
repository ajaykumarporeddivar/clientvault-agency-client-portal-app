'use client';
import { clsx } from 'clsx';
import { Lucide } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-zinc-900 text-zinc-100 py-4">
      <div className="container mx-auto flex justify-between">
        <h1 className="text-lg font-bold">ClientVault</h1>
        <nav>
          <ul className="flex items-center space-x-4">
            <li>
              <a href="#" className="text-zinc-100 hover:text-white">
                <Lucide icon="layout-grid" className="mr-2" />
                Dashboard
              </a>
            </li>
            <li>
              <a href="#" className="text-zinc-100 hover:text-white">
                <Lucide icon="file-text" className="mr-2" />
                Deliverables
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
      </div>
    </header>
  );
}