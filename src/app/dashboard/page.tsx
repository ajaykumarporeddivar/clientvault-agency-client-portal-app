'use client'

import { useState, useEffect, useMemo, ChangeEventHandler } from 'react'
import { AppHeader } from '@/components/layout'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Avatar,
  Table,
  Button,
} from '@/components/ui' // Assuming these UI components exist as per instruction
import { BarChart, Sparkline, StatCard } from '@/components/charts' // Assuming these chart components exist
import {
  projects,
  deliverables,
  reports,
  recentActivity,
  demoUser,
  sparklineData, // Single sparkline data for all StatCards
  chartData,
} from '@/lib/data'
import { Project, Deliverable, Report, RecentActivity, DemoUser } from '@/lib/types' // Ensure types are imported
import { Search } from 'lucide-react'

// Helper functions (as utils.ts does not provide them in the current generation step)
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

const formatDate = (dateString: string): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateString))
}

export default function DashboardPage(): JSX.Element {
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Derive KPIs from data
  const totalActiveProjects = projects.filter(p => p.status === 'Active').length
  const deliverablesPendingReview = deliverables.filter(d => d.status === 'Pending Review').length
  const reportsSentLastMonth = reports.filter(r => {
    const sentDate = new Date(r.sentAt || '')
    const now = new Date()
    return r.status === 'Sent' && sentDate.getMonth() === now.getMonth() && sentDate.getFullYear() === now.getFullYear()
  }).length
  const projectsInReviewStage = projects.filter(p => p.currentStage === 'Review').length

  const STATS = useMemo(() => ({
    totalActiveProjects: {
      label: 'Active Projects',
      value: totalActiveProjects,
      change: '+12%', // Hardcoded for demo
      sparkline: sparklineData,
    },
    deliverablesPendingReview: {
      label: 'Pending Deliverables',
      value: deliverablesPendingReview,
      change: '-5%',
      sparkline: sparklineData,
    },
    reportsSent: {
      label: 'Reports Sent (This Month)',
      value: reportsSentLastMonth,
      change: '+8%',
      sparkline: sparklineData,
    },
    projectsInReview: {
      label: 'Projects in Review',
      value: projectsInReviewStage,
      change: '0%',
      sparkline: sparklineData,
    },
  }), [totalActiveProjects, deliverablesPendingReview, reportsSentLastMonth, projectsInReviewStage]);


  // Filtered projects for the main table
  const filteredProjects = useMemo(() => {
    return projects.filter(project =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.currentStage.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery, projects])

  const handleSearchChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setSearchQuery(e.target.value)
  }

  const handleExport = (): void => {
    const headers = ['ID', 'Name', 'Client Name', 'Current Stage', 'Status', 'Created At', 'Updated At']
    const csvContent =
      headers.join(',') +
      '\n' +
      filteredProjects
        .map(p =>
          [
            p.id,
            p.name,
            p.clientName,
            p.currentStage,
            p.status,
            p.createdAt,
            p.updatedAt,
          ].map(field => `"${field}"`).join(',')
        )
        .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.setAttribute('download', 'projects.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setToastMessage('Projects data exported successfully!')
  }

  const handleQuickAction = (actionName: string): void => {
    setToastMessage(`Action "${actionName}" triggered!`)
  }

  // Auto-clear toast messages
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [toastMessage])

  return (
    <>
      <AppHeader
        title="Dashboard"
        subtitle={`Good morning, ${demoUser.name}`}
        actions={<Button size="sm" onClick={() => handleQuickAction('New Project')}>+ New Project</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {Object.values(STATS).map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value.toString()} // Assuming value is a number, convert to string
            change={stat.change}
            sparklineData={stat.sparkline}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-zinc-900 font-bold tracking-tight">Project Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-zinc-600 text-sm mb-4">Last 12 weeks</p>
            <BarChart data={chartData.weekly} labels={chartData.labels} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-zinc-900 font-bold tracking-tight">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivity.map((activity, index) => (
              <div
                key={activity.id}
                className={`flex items-center gap-3 py-2 ${index < recentActivity.length - 1 ? 'border-b border-zinc-200' : ''}`}
              >
                <Avatar src={activity.userAvatar} alt={activity.userName} className="h-8 w-8 rounded-full" />
                <div className="flex-1">
                  <p className="text-zinc-600 text-sm">{activity.userName} {activity.action}</p>
                  <p className="text-zinc-400 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-zinc-900 font-bold tracking-tight">All Projects</CardTitle>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search projects..."
                className="pl-9 pr-4 py-2 rounded-md border border-zinc-200 focus:ring-zinc-900 focus:border-zinc-900 text-sm w-48"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </div>
            <Button size="sm" variant="outline" onClick={handleExport}>Export</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table className="min-w-full divide-y divide-zinc-200 overflow-x-auto">
            <thead className="bg-zinc-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Name
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Client
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Stage
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Created At
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-zinc-200">
              {filteredProjects.map((project: Project) => (
                <tr
                  key={project.id}
                  className={`hover:bg-zinc-50 cursor-pointer ${selectedRowId === project.id ? 'bg-zinc-100' : ''}`}
                  onClick={() => setSelectedRowId(project.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">{project.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600">{project.clientName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600">{project.currentStage}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Badge
                      variant={
                        project.status === 'Active' ? 'success' :
                        project.status === 'Completed' ? 'default' :
                        project.status === 'Paused' ? 'warning' : 'error'
                      }
                      className={
                        project.status === 'Active' ? 'text-emerald-600 bg-emerald-50 border-emerald-200' :
                        project.status === 'Completed' ? 'text-zinc-600 bg-zinc-50 border-zinc-200' :
                        project.status === 'Paused' ? 'text-amber-600 bg-amber-50 border-amber-200' :
                        'text-red-600 bg-red-50 border-red-200'
                      }
                    >
                      {project.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-600">{formatDate(project.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="p-4 text-sm text-zinc-600">
            Showing {filteredProjects.length} of {projects.length} results
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-start">
        <Button onClick={() => handleQuickAction('Create New Client')}>Create New Client</Button>
        <Button onClick={() => handleQuickAction('Send Invoice')}>Send Invoice</Button>
        <Button onClick={() => handleQuickAction('Generate Report')}>Generate Report</Button>
      </div>

      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg z-50">
          {toastMessage}
        </div>
      )}
    </>
  )
}