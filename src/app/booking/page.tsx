'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CalendarDays, MapPin, Users, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    location: '',
    description: '',
    budget: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          eventType: '',
          eventDate: '',
          location: '',
          description: '',
          budget: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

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
              <Link href="/gallery" className="text-gray-700 hover:text-emerald-600 transition-colors">Galeri</Link>
              <Link href="/#events" className="text-gray-700 hover:text-emerald-600 transition-colors">Jadwal</Link>
              <Link href="/booking" className="text-emerald-600 font-semibold">Booking</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Booking Performance
          </h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Jadikan acara Anda lebih berkesan dengan penampilan Arimbi Qosidah
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Form Booking</CardTitle>
                <CardDescription>
                  Lengkapi form berikut untuk mengundang Arimbi Qosidah ke acara Anda
                </CardDescription>
              </CardHeader>
              <CardContent>
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <p className="text-green-800">
                        Terima kasih! Form booking Anda telah kami terima. Kami akan menghubungi Anda segera.
                      </p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800">
                      Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nama Lengkap *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">No. WhatsApp *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                        placeholder="0812-3456-7890"
                      />
                    </div>
                    <div>
                      <Label htmlFor="eventType">Jenis Acara *</Label>
                      <Select value={formData.eventType} onValueChange={(value) => handleInputChange('eventType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih jenis acara" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wedding">Pernikahan</SelectItem>
                          <SelectItem value="haflah">Haflah/Walimah</SelectItem>
                          <SelectItem value="seminar">Seminar</SelectItem>
                          <SelectItem value="festival">Festival</SelectItem>
                          <SelectItem value="corporate">Acara Korporat</SelectItem>
                          <SelectItem value="community">Acara Komunitas</SelectItem>
                          <SelectItem value="other">Lainnya</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="eventDate">Tanggal Acara *</Label>
                      <Input
                        id="eventDate"
                        type="date"
                        value={formData.eventDate}
                        onChange={(e) => handleInputChange('eventDate', e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Lokasi Acara *</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        required
                        placeholder="Nama venue atau alamat"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="budget">Estimasi Budget</Label>
                    <Input
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => handleInputChange('budget', e.target.value)}
                      placeholder="Opsional: Contoh: Rp 5.000.000 - 10.000.000"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Deskripsi Acara</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Ceritakan lebih detail tentang acara Anda (waktu, durasi, jumlah tamu, dll)"
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-emerald-600 hover:bg-emerald-700 py-3"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Booking'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card className="shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-xl">Informasi Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold">WhatsApp</p>
                    <p className="text-gray-600">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Clock className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Jam Operasional</p>
                    <p className="text-gray-600">Senin - Sabtu: 09:00 - 21:00</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold">Lokasi Basecamp</p>
                    <p className="text-gray-600">Jakarta, Indonesia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Info */}
            <Card className="shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-xl">Paket Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border border-emerald-200 rounded-lg bg-emerald-50">
                  <h4 className="font-semibold text-emerald-800 mb-2">Paket Standar</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Durasi 45-60 menit</li>
                    <li>• 6-8 personil</li>
                    <li>• Sound system</li>
                    <li>• 5-7 lagu pilihan</li>
                  </ul>
                </div>
                <div className="p-4 border border-emerald-200 rounded-lg bg-emerald-50">
                  <h4 className="font-semibold text-emerald-800 mb-2">Paket Premium</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Durasi 90-120 menit</li>
                    <li>• 8-10 personil</li>
                    <li>• Sound system + lighting</li>
                    <li>• 10-12 lagu pilihan</li>
                    <li>• MC & interaktif session</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card className="shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-xl">Persyaratan</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Booking minimal 2 minggu sebelum acara</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>DP 50% untuk konfirmasi</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Stage minimal 6x4 meter</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-emerald-600 mr-2">•</span>
                    <span>Ruang ganti yang nyaman</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}