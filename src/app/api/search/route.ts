import { NextRequest, NextResponse } from 'next/server'
import { projects, deliverables, reports } from '@/lib/data'
import { Project, Deliverable, Report } from '@/lib/types'

export async function GET(req: NextRequest): Promise<NextResponse> {
  console.log(JSON.stringify({ route: '/api/search', method: 'GET', ts: Date.now() }))
  try {
    const { searchParams } = req.nextUrl
    const q = searchParams.get('q')?.toLowerCase() || ''
    const type = searchParams.get('type')?.toLowerCase()

    let results: (Project | Deliverable | Report)[] = []

    if (!q) {
      // If query is empty, return the first 5 projects as a default
      results = projects.slice(0, 5)
    } else {
      let filteredProjects: Project[] = []
      let filteredDeliverables: Deliverable[] = []
      let filteredReports: Report[] = []

      if (!type || type === 'project') {
        filteredProjects = projects.filter(
          (p) => p.name.toLowerCase().includes(q) || p.clientName.toLowerCase().includes(q)
        )
      }
      if (!type || type === 'deliverable') {
        filteredDeliverables = deliverables.filter(
          (d) => d.name.toLowerCase().includes(q) || d.clientName.toLowerCase().includes(q)
        )
      }
      if (!type || type === 'report') {
        filteredReports = reports.filter(
          (r) => r.title.toLowerCase().includes(q) || r.content.toLowerCase().includes(q)
        )
      }

      results = [...filteredProjects, ...filteredDeliverables, ...filteredReports]
      // Ensure no more than 20 results
      results = results.slice(0, 20)
    }

    return NextResponse.json({
      ok: true,
      data: {
        results,
        total: results.length,
        query: q,
      },
    })
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/search', error: String(e), ts: Date.now() }))
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 })
  }
}