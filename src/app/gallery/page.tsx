'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Play, Music, Image, Filter, Grid, List } from 'lucide-react'
import Link from 'next/link'

export default function GalleryPage() {
  const [media, setMedia] = useState([])
  const [filteredMedia, setFilteredMedia] = useState([])
  const [activeTab, setActiveTab] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMedia()
  }, [])

  useEffect(() => {
    filterMedia()
  }, [media, activeTab])

  const fetchMedia = async () => {
    try {
      const response = await fetch('/api/media')
      const data = await response.json()
      setMedia(data)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch media:', error)
      setLoading(false)
    }
  }

  const filterMedia = () => {
    if (activeTab === 'all') {
      setFilteredMedia(media)
    } else {
      setFilteredMedia(media.filter(item => item.type === activeTab))
    }
  }

  const categories = [...new Set(media.map(item => item.category).filter(Boolean))]

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-emerald-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <img src="/logo-arimbi.png" alt="Arimbi Qosidah" className="w-8 h-8" />
              <span className="text-xl font-bold text-emerald-800">Arimbi Qosidah</span>
            </Link>
            
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-emerald-600 transition-colors">Beranda</Link>
              <Link href="/gallery" className="text-emerald-600 font-semibold">Galeri</Link>
              <Link href="/#events" className="text-gray-700 hover:text-emerald-600 transition-colors">Jadwal</Link>
              <Link href="/booking" className="text-gray-700 hover:text-emerald-600 transition-colors">Booking</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Galeri Penampilan
          </h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Dokumentasi lengkap penampilan dan kegiatan Arimbi Qosidah
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex justify-between items-center mb-8">
            <TabsList className="bg-emerald-100">
              <TabsTrigger value="all" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                Semua
              </TabsTrigger>
              <TabsTrigger value="video" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Play className="w-4 h-4 mr-2" />
                Video
              </TabsTrigger>
              <TabsTrigger value="audio" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Music className="w-4 h-4 mr-2" />
                Audio
              </TabsTrigger>
              <TabsTrigger value="photo" className="data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Image className="w-4 h-4 mr-2" alt="Photo icon" />
                Foto
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="border-emerald-600"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="border-emerald-600"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <TabsContent value={activeTab} className="mt-0">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Memuat galeri...</p>
              </div>
            ) : filteredMedia.length === 0 ? (
              <div className="text-center py-12">
                <Image className="w-16 h-16 text-gray-400 mx-auto mb-4" alt="No media available" />
                <p className="text-gray-600">Belum ada media dalam kategori ini</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMedia.map((item) => (
                  <Card key={item.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow group bg-white">
                    <div className="aspect-video bg-gray-200 relative">
                      {item.type === 'video' ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                          <Play className="h-12 w-12 text-white group-hover:scale-110 transition-transform" />
                        </div>
                      ) : item.type === 'audio' ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-emerald-100">
                          <Music className="h-12 w-12 text-emerald-600" />
                        </div>
                      ) : (
                        <img 
                          src={item.thumbnail || item.url} 
                          alt={item.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      {item.featured && (
                        <Badge className="absolute top-2 right-2 bg-yellow-500">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge className="bg-emerald-100 text-emerald-800">
                          {item.type}
                        </Badge>
                        {item.category && (
                          <Badge variant="outline" className="border-emerald-600 text-emerald-600">
                            {item.category}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        className="w-full bg-emerald-600 hover:bg-emerald-700"
                        onClick={() => {
                          if (item.type === 'video' || item.type === 'audio') {
                            window.open(item.url, '_blank')
                          } else {
                            window.open(item.url, '_blank')
                          }
                        }}
                      >
                        {item.type === 'video' ? 'Tonton Video' : 
                         item.type === 'audio' ? 'Dengarkan Audio' : 'Lihat Foto'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMedia.map((item) => (
                  <Card key={item.id} className="shadow-lg hover:shadow-xl transition-shadow bg-white">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 aspect-video md:aspect-square bg-gray-200 relative">
                        {item.type === 'video' ? (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <Play className="h-12 w-12 text-white" />
                          </div>
                        ) : item.type === 'audio' ? (
                          <div className="absolute inset-0 flex items-center justify-center bg-emerald-100">
                            <Music className="h-12 w-12 text-emerald-600" />
                          </div>
                        ) : (
                          <img 
                            src={item.thumbnail || item.url} 
                            alt={item.title} 
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className="bg-emerald-100 text-emerald-800">
                            {item.type}
                          </Badge>
                          {item.category && (
                            <Badge variant="outline" className="border-emerald-600 text-emerald-600">
                              {item.category}
                            </Badge>
                          )}
                          {item.featured && (
                            <Badge className="bg-yellow-500">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-600 mb-4">{item.description}</p>
                        <Button 
                          className="bg-emerald-600 hover:bg-emerald-700"
                          onClick={() => {
                            if (item.type === 'video' || item.type === 'audio') {
                              window.open(item.url, '_blank')
                            } else {
                              window.open(item.url, '_blank')
                            }
                          }}
                        >
                          {item.type === 'video' ? 'Tonton Video' : 
                           item.type === 'audio' ? 'Dengarkan Audio' : 'Lihat Foto'}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}