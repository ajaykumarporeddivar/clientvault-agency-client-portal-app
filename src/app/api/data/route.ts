import { NextRequest, NextResponse } from 'next/server'
import { projects, deliverables, reports } from '@/lib/data'
import { Project, Deliverable, Report } from '@/lib/types'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function GET(): Promise<NextResponse> {
  console.log(JSON.stringify({ route: '/api/data', method: 'GET', ts: Date.now() }))
  try {
    const data = {
      projects,
      deliverables,
      reports,
    }

    return NextResponse.json(
      {
        ok: true,
        data: {
          ...data,
          totalProjects: projects.length,
          totalDeliverables: deliverables.length,
          totalReports: reports.length,
        },
      },
      { headers: CORS_HEADERS }
    )
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/data', error: String(e), ts: Date.now() }))
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500, headers: CORS_HEADERS })
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  console.log(JSON.stringify({ route: '/api/data', method: 'POST', ts: Date.now() }))
  try {
    const body = await req.json()
    return NextResponse.json(
      {
        ok: true,
        message: 'Demo mode — data not persisted',
        received: body,
      },
      { headers: CORS_HEADERS }
    )
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/data', error: String(e), ts: Date.now() }))
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500, headers: CORS_HEADERS })
  }
}

export async function OPTIONS(): Promise<NextResponse> {
  return NextResponse.json({}, { status: 200, headers: CORS_HEADERS })
}