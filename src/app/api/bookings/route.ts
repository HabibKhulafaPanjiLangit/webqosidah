import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const limit = searchParams.get('limit')
    
    let whereClause: any = {}
    
    if (status) {
      whereClause.status = status
    }
    
    const bookings = await db.booking.findMany({
      where: whereClause,
      orderBy: {
        createdAt: 'desc'
      },
      take: limit ? parseInt(limit) : undefined
    })
    
    return NextResponse.json(bookings)
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, eventType, eventDate, location, description, budget } = body
    
    if (!name || !email || !phone || !eventType || !eventDate || !location) {
      return NextResponse.json(
        { error: 'Name, email, phone, event type, event date, and location are required' },
        { status: 400 }
      )
    }
    
    const booking = await db.booking.create({
      data: {
        name,
        email,
        phone,
        eventType,
        eventDate: new Date(eventDate),
        location,
        description,
        budget,
        status: 'pending'
      }
    })
    
    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}