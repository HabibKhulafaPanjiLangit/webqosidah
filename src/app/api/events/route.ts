import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type')
    const limit = searchParams.get('limit')
    
    let whereClause: any = {}
    
    if (status) {
      whereClause.status = status
    }
    
    if (type) {
      whereClause.type = type
    }
    
    const events = await db.event.findMany({
      where: whereClause,
      orderBy: {
        date: 'asc'
      },
      take: limit ? parseInt(limit) : undefined
    })
    
    return NextResponse.json(events)
  } catch (error) {
    console.error('Error fetching events:', error)
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, date, location, type, status } = body
    
    if (!title || !date) {
      return NextResponse.json(
        { error: 'Title and date are required' },
        { status: 400 }
      )
    }
    
    const event = await db.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        type: type || 'performance',
        status: status || 'upcoming'
      }
    })
    
    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error('Error creating event:', error)
    return NextResponse.json(
      { error: 'Failed to create event' },
      { status: 500 }
    )
  }
}