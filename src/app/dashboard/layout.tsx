'use client'

import { AppSidebar } from '@/components/layout'
import { LayoutGrid, FileText, Mail, Settings } from 'lucide-react'
import React from 'react'

// Define navigation items based on the FORGE spec and feature cards
const navItems = [
  { icon: <LayoutGrid size={16} />, label: 'Client Projects', href: '/dashboard/client-projects' },
  { icon: <FileText size={16} />, label: 'Deliverables', href: '/dashboard/deliverable-review' },
  { icon: <Mail size={16} />, label: 'Weekly Reports', href: '/dashboard/weekly-reports' },
  { icon: <Settings size={16} />, label: 'Settings', href: '/dashboard/settings' },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* Sidebar with project name and navigation items */}
      <AppSidebar items={navItems} projectName="ClientVault" />
      
      {/* Main content area */}
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}