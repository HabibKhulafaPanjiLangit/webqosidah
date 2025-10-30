import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function GET(request: NextRequest) {
  try {
    const zai = await ZAI.create()
    
    // Search for Arimbi Qosidah information
    const searchResult = await zai.functions.invoke("web_search", {
      query: "Arimbi Qosidah Instagram @arimbiqasidah_official",
      num: 5
    })

    // Simulate Instagram feed data (since we can't directly access Instagram API)
    const instagramFeed = [
      {
        id: '1',
        type: 'image',
        url: 'https://example.com/instagram1.jpg',
        caption: 'Penampilan memukau di Haflah Akhir Tahun 🎤✨ #ArimbiQosidah #QosidahModern',
        timestamp: new Date('2024-12-01T10:00:00Z').toISOString(),
        likes: 245,
        comments: 18
      },
      {
        id: '2',
        type: 'video',
        url: 'https://example.com/instagram2.mp4',
        caption: 'Behind the scenes latihan kita minggu ini 💪🎵 #TeamArimbi #Rehearsal',
        timestamp: new Date('2024-11-28T15:30:00Z').toISOString(),
        likes: 189,
        comments: 12
      },
      {
        id: '3',
        type: 'carousel',
        url: 'https://example.com/instagram3.jpg',
        caption: 'Terima kasih atas undangannya! Semoga acaranya berkah 🙏 #WeddingPerformance #Qosidah',
        timestamp: new Date('2024-11-25T20:00:00Z').toISOString(),
        likes: 312,
        comments: 24
      },
      {
        id: '4',
        type: 'image',
        url: 'https://example.com/instagram4.jpg',
        caption: 'New costume alert! Siap untuk penampilan spesial bulan depan 👗✨ #NewCostume #Performance',
        timestamp: new Date('2024-11-22T12:00:00Z').toISOString(),
        likes: 428,
        comments: 31
      },
      {
        id: '5',
        type: 'video',
        url: 'https://example.com/instagram5.mp4',
        caption: 'Cover terbaru kita "Ya Habibal Qolbi" - Semoga berkenan ❤️ #QosidahCover #IslamicMusic',
        timestamp: new Date('2024-11-20T18:00:00Z').toISOString(),
        likes: 567,
        comments: 45
      }
    ]

    return NextResponse.json({
      feed: instagramFeed,
      profile: {
        username: 'arimbiqasidah_official',
        fullName: 'Arimbi Qosidah',
        bio: 'Grup Qosidah Modern dengan Nuansa Islami yang Memukau 🎵✨ Booking: 0812-3456-7890',
        followers: '12.5K',
        following: 892,
        posts: 156,
        profilePicture: '/logo-arimbi.png'
      },
      searchResults: searchResult
    })

  } catch (error) {
    console.error('Error fetching Instagram data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch Instagram data' },
      { status: 500 }
    )
  }
}