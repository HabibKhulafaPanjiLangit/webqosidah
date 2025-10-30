import { db } from '@/lib/db'

async function seedData() {
  try {
    // Seed Events
    const events = await Promise.all([
      db.event.create({
        data: {
          title: 'Haflah Akhir Tahun SDIT Al-Hikmah',
          description: 'Penampilan qosidah dalam rangka haflah akhir tahun dan wisuda siswa',
          date: new Date('2024-12-20T19:00:00Z'),
          location: 'Aula SDIT Al-Hikmah, Jakarta Selatan',
          type: 'performance',
          status: 'upcoming'
        }
      }),
      db.event.create({
        data: {
          title: 'Festival Seni Islam Jakarta',
          description: 'Partisipasi dalam festival seni Islam tingkat provinsi',
          date: new Date('2024-12-25T14:00:00Z'),
          location: 'Balai Sidang Jakarta',
          type: 'festival',
          status: 'upcoming'
        }
      }),
      db.event.create({
        data: {
          title: 'Pernikahan Akbar & Siti',
          description: 'Penampilan qosidah dalam resepsi pernikahan',
          date: new Date('2024-12-28T20:00:00Z'),
          location: 'Hotel Grand Sahid Jaya, Jakarta',
          type: 'wedding',
          status: 'upcoming'
        }
      }),
      db.event.create({
        data: {
          title: 'Maulid Nabi Muhammad SAW',
          description: 'Perayaan Maulid Nabi di Masjid Jami Al-Ikhlas',
          date: new Date('2024-09-15T19:00:00Z'),
          location: 'Masjid Jami Al-Ikhlas, Bekasi',
          type: 'religious',
          status: 'completed'
        }
      })
    ])

    // Seed Media
    const media = await Promise.all([
      db.media.create({
        data: {
          title: 'Ya Rasulullah - Live Performance',
          description: 'Penampilan live qosidah "Ya Rasulullah" di acara Haflah',
          type: 'video',
          url: 'https://example.com/video1.mp4',
          thumbnail: 'https://example.com/thumb1.jpg',
          category: 'performance',
          featured: true
        }
      }),
      db.media.create({
        data: {
          title: 'Sholawat Badar - Audio Version',
          description: 'Versi audio dari sholawat Badar dengan aransemen modern',
          type: 'audio',
          url: 'https://example.com/audio1.mp3',
          category: 'performance',
          featured: true
        }
      }),
      db.media.create({
        data: {
          title: 'Behind the Scenes - Rehearsal',
          description: 'Dokumentasi latihan Arimbi Qosidah',
          type: 'photo',
          url: 'https://example.com/photo1.jpg',
          category: 'behind_the_scenes',
          featured: false
        }
      }),
      db.media.create({
        data: {
          title: 'Performance at Islamic Festival',
          description: 'Penampilan memukau di Festival Seni Islam Jakarta',
          type: 'video',
          url: 'https://example.com/video2.mp4',
          thumbnail: 'https://example.com/thumb2.jpg',
          category: 'performance',
          featured: true
        }
      }),
      db.media.create({
        data: {
          title: 'Ya Habibal Qolbi - Cover',
          description: 'Cover qosidah modern "Ya Habibal Qolbi"',
          type: 'audio',
          url: 'https://example.com/audio2.mp3',
          category: 'cover',
          featured: false
        }
      })
    ])

    // Seed Team Members
    const teamMembers = await Promise.all([
      db.teamMember.create({
        data: {
          name: 'Siti Nurhaliza',
          role: 'Vocalist & Leader',
          bio: 'Pendiri dan vokalis utama Arimbi Qosidah dengan pengalaman 10+ tahun',
          image: 'https://example.com/siti.jpg',
          socialLinks: {
            instagram: '@siti_arimbi',
            youtube: 'Siti Arimbi'
          },
          order: 1
        }
      }),
      db.teamMember.create({
        data: {
          name: 'Aisyah Rahman',
          role: 'Vocalist',
          bio: 'Vokalis dengan suara merdu dan penghayatan mendalam',
          image: 'https://example.com/aisyah.jpg',
          socialLinks: {
            instagram: '@aisyah_arimbi'
          },
          order: 2
        }
      }),
      db.teamMember.create({
        data: {
          name: 'Fatimah Abdullah',
          role: 'Music Director',
          bio: 'Pengarah musik dengan keahlian dalam aransemen qosidah modern',
          image: 'https://example.com/fatimah.jpg',
          socialLinks: {
            instagram: '@fatimah_arimbi'
          },
          order: 3
        }
      }),
      db.teamMember.create({
        data: {
          name: 'Khadijah Ahmad',
          role: 'Percussionist',
          bio: 'Ahli perkusi yang memberikan irama dinamis pada setiap penampilan',
          image: 'https://example.com/khadijah.jpg',
          socialLinks: {
            instagram: '@khadijah_arimbi'
          },
          order: 4
        }
      })
    ])

    console.log('Database seeded successfully!')
    console.log(`Created ${events.length} events`)
    console.log(`Created ${media.length} media items`)
    console.log(`Created ${teamMembers.length} team members`)

  } catch (error) {
    console.error('Error seeding database:', error)
  }
}

// Run seed function
seedData()