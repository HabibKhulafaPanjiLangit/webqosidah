'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CalendarDays, MapPin, Play, Music, Users, Star, ChevronRight, Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [upcomingEvents, setUpcomingEvents] = useState([])
  const [featuredMedia, setFeaturedMedia] = useState([])

  useEffect(() => {
    // Fetch initial data
    fetchEvents()
    fetchFeaturedMedia()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events')
      const data = await response.json()
      setUpcomingEvents(data.slice(0, 3))
    } catch (error) {
      console.error('Failed to fetch events:', error)
    }
  }

  const fetchFeaturedMedia = async () => {
    try {
      const response = await fetch('/api/media?featured=true')
      const data = await response.json()
      setFeaturedMedia(data.slice(0, 3))
    } catch (error) {
      console.error('Failed to fetch media:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-emerald-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <img src="/logo-arimbi.png" alt="Arimbi Qosidah" className="w-10 h-10" />
              <span className="text-xl font-bold text-emerald-800">Arimbi Qosidah</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#home" className="text-gray-700 hover:text-emerald-600 transition-colors">Beranda</Link>
              <Link href="#about" className="text-gray-700 hover:text-emerald-600 transition-colors">Tentang</Link>
              <Link href="#media" className="text-gray-700 hover:text-emerald-600 transition-colors">Galeri</Link>
              <Link href="#events" className="text-gray-700 hover:text-emerald-600 transition-colors">Jadwal</Link>
              <Link href="#booking" className="text-gray-700 hover:text-emerald-600 transition-colors">Booking</Link>
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Hubungi Kami
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2">
              <Link href="#home" className="block py-2 text-gray-700 hover:text-emerald-600">Beranda</Link>
              <Link href="#about" className="block py-2 text-gray-700 hover:text-emerald-600">Tentang</Link>
              <Link href="#media" className="block py-2 text-gray-700 hover:text-emerald-600">Galeri</Link>
              <Link href="#events" className="block py-2 text-gray-700 hover:text-emerald-600">Jadwal</Link>
              <Link href="#booking" className="block py-2 text-gray-700 hover:text-emerald-600">Booking</Link>
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                Hubungi Kami
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/arimbi-performance.jpg" 
            alt="Arimbi Performance" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/80 via-emerald-800/60 to-emerald-900/80"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="mb-8">
            <img src="/logo-arimbi.png" alt="Arimbi Qosidah" className="w-32 h-32 mx-auto mb-6" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Arimbi Qosidah
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-emerald-100">
            Grup Qosidah Modern dengan Nuansa Islami yang Memukau
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4">
              <Play className="mr-2 h-5 w-5" />
              Tonton Penampilan
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-800 px-8 py-4">
              <CalendarDays className="mr-2 h-5 w-5" />
              Lihat Jadwal
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-800">Tentang Kami</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Mengenal Arimbi Qosidah Lebih Dekat
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Grup qosidah yang memadukan nilai-nilai islami dengan sentuhan modern, 
              menghadirkan penampilan yang inspiratif dan memukau
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-emerald-100 shadow-lg hover:shadow-xl transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Music className="h-8 w-8 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Musik Islami</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Menghadirkan musik qosidah dengan aransemen modern yang tetap mempertahankan nilai-nilai islami
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 shadow-lg hover:shadow-xl transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Tim Profesional</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Didukung oleh tim yang berpengalaman dan berdedikasi tinggi dalam seni islami
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-emerald-100 shadow-lg hover:shadow-xl transition-shadow bg-white">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Penampilan Berkualitas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Setiap penampilan dipersiapkan dengan matang untuk memberikan pengalaman terbaik
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Media */}
      <section id="media" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-800">Galeri</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Penampilan Terbaru Kami
            </h2>
            <p className="text-xl text-gray-600">
              Dokumentasi penampilan dan kegiatan Arimbi Qosidah
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredMedia.map((media) => (
              <Card key={media.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow bg-white">
                <div className="aspect-video bg-gray-200 relative">
                  {media.type === 'video' ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Play className="h-12 w-12 text-emerald-600" />
                    </div>
                  ) : (
                    <img src={media.thumbnail || media.url} alt={media.title} className="w-full h-full object-cover" />
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{media.title}</CardTitle>
                  <CardDescription>{media.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white">
              Lihat Semua Galeri
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="events" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-800">Jadwal</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Penampilan Mendatang
            </h2>
            <p className="text-xl text-gray-600">
              Saksikan penampilan kami di berbagai acara
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="border-emerald-100 shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-emerald-100 text-emerald-800">
                      {event.type}
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800">
                      {event.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <CalendarDays className="h-4 w-4 mr-2" />
                      {new Date(event.date).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    {event.location && (
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {event.location}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-emerald-100 text-emerald-800">Instagram</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Update Terbaru dari Instagram
            </h2>
            <p className="text-xl text-gray-600">
              Ikuti kami di @arimbiqasidah_official untuk update terbaru
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group bg-white">
                <div className="aspect-square bg-gradient-to-br from-emerald-100 to-emerald-200 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                        <Play className="h-8 w-8 text-emerald-600" />
                      </div>
                      <p className="text-emerald-700 font-medium">Instagram Post</p>
                    </div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-white/90 text-gray-800">
                      {item === 1 ? 'Video' : item === 3 ? 'Carousel' : 'Photo'}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {item === 1 && 'Penampilan memukau di Haflah Akhir Tahun 🎤✨ #ArimbiQosidah #QosidahModern'}
                    {item === 2 && 'Behind the scenes latihan kita minggu ini 💪🎵 #TeamArimbi #Rehearsal'}
                    {item === 3 && 'Terima kasih atas undangannya! Semoga acaranya berkah 🙏 #WeddingPerformance'}
                    {item === 4 && 'New costume alert! Siap untuk penampilan spesial bulan depan 👗✨'}
                    {item === 5 && 'Cover terbaru kita "Ya Habibal Qolbi" - Semoga berkenan ❤️'}
                    {item === 6 && 'Latihan rutin mingguan dengan semangat yang baru! 💪'}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{item === 1 ? '2 hari lalu' : item === 2 ? '5 hari lalu' : `${item * 2} hari lalu`}</span>
                    <div className="flex items-center space-x-3">
                      <span>❤️ {100 * item}</span>
                      <span>💬 {5 * item}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              onClick={() => window.open('https://www.instagram.com/arimbiqasidah_official/', '_blank')}
            >
              Follow @arimbiqasidah_official
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="booking" className="py-20 px-4 bg-emerald-600">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ingin Mengundang Arimbi Qosidah?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Jadikan acara Anda lebih berkesan dengan penampilan kami
          </p>
          <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4">
            Form Booking
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/logo-arimbi.png" alt="Arimbi Qosidah" className="w-8 h-8" />
                <span className="text-lg font-bold">Arimbi Qosidah</span>
              </div>
              <p className="text-gray-400">
                Grup qosidah modern dengan nuansa islami yang memukau
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#home" className="hover:text-white">Beranda</Link></li>
                <li><Link href="#about" className="hover:text-white">Tentang</Link></li>
                <li><Link href="#media" className="hover:text-white">Galeri</Link></li>
                <li><Link href="#events" className="hover:text-white">Jadwal</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#booking" className="hover:text-white">Booking Performance</Link></li>
                <li><Link href="#" className="hover:text-white">Workshop</Link></li>
                <li><Link href="#" className="hover:text-white">Kolaborasi</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>WhatsApp: +62 812-3456-7890</li>
                <li>Email: info@arimbiqosidah.com</li>
                <li>Instagram: @arimbiqasidah_official</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Arimbi Qosidah. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}