'use client';

import { useParams } from 'next/navigation';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { useState } from 'react';
import { DatePicker } from '@/components/ui/date-picker';

const roomData: Record<string, { title: string; description: string; price: string; features: string[]; images: string[] }> = {
  'ocean-suite': {
    title: 'Ocean Suite',
    description: 'Wake up to the sound of waves in our signature Ocean Suite. Featuring floor-to-ceiling windows, a private terrace, and direct beach access, this suite is the epitome of coastal luxury.',
    price: '1,250',
    features: ['1 King Bed', 'Ocean View', 'Private Terrace', 'Rain Shower', 'Butler Service'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCjVW-9ahbEJIkZRjIvhQxVTyIgI84iGHvmt4LVO8VSKqfWTI0GQ6k0vwkSnQ5-7QMXkyfDIhh5FvQCIRtIlBlagC6EAj_SkSuCNJ8mQ9-62CVnRtavgqMVTCCdEquawDr5xXvnfvkkQOENQYdK-TErLi85DaS9eCz-M0piwG2JT6Fy7vIjsav7TP8rOMfDqiCMxpGkiimdPmZrSfSR9Y2eZZ6b8-firSazNlBYu_f5ZBBmXzek2-FEChT7frHTk4pHwe0c2YjFCGe0',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  'garden-villa': {
    title: 'Garden Villa',
    description: 'Nestled in our lush tropical gardens, the Garden Villa offers ultimate privacy and tranquility. Enjoy your own plunge pool and outdoor dining area.',
    price: '950',
    features: ['1 King Bed', 'Garden View', 'Private Plunge Pool', 'Outdoor Shower', 'Hammock'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsm7H2-DH9m5jwIkho4sD3GWgDGsFCIAHnJYGQIvJzJ07siKwnwybOOWJ0i5yUMk95_3OUnw0_HFVUlonAFE3ulBZpWCZOSc-NyIBqs3yRm684HovdDG1X_13jtvNwFr1EpS1Brz3CW9C0NtxH4sD8b5wPCZZsekZshrgYH-OMO48mE548cS9vpsfGHqfhPbSPO5TnH4_Hms99-v2rfpST0ZdwZnnmMmA4gtKH9vFAbQq36pf1wLxb-e6_41Zpghlah3k27rlJkoDo',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  'royal-penthouse': {
    title: 'Royal Penthouse',
    description: 'Experience the height of luxury in our Royal Penthouse. Spanning the entire top floor, this residence features panoramic views, a private chef, and unmatched opulence.',
    price: '5,000',
    features: ['3 King Beds', 'Panoramic City View', 'Private Chef', 'Jacuzzi', 'Helipad Access'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAuDngPOEPbpnS1ult7ONuvHf3Iz72tKF_VsrDL06p8lxnlschG8LP3GPBTw0ovQs73KtUoJYIS9oLsXnXma0DioBisKj9-1GWSW9AaVZnS_6RbnsDrF32-Eu_ko6FybXBZ42-bKAdZUJBc0_k7oMNMfHVL2SfdCIMYcKirEpvmazigP-8hpq4vAocQ8xMfr7CtXU1MuXdW0W6Wd0NosEWP4XYbu7wZIyHD60H-NZTRQny1tqa0JT59C5QYzWx8Kl_TzPvUfUf9IsaF',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1200'
    ]
  }
};

export default function RoomDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const room = roomData[slug];
  
  const [checkIn, setCheckIn] = useState<Date | undefined>(undefined);
  const [checkOut, setCheckOut] = useState<Date | undefined>(undefined);

  if (!room) {
    return (
      <main className="min-h-screen bg-background-dark text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Room Not Found</h1>
          <Link href="/rooms" className="text-primary hover:underline">Back to Suites</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background-dark text-white">
      <Navbar />
      
      {/* Hero Image */}
      <section className="relative h-[60vh] w-full">
        <Image 
          src={room.images[0]} 
          alt={room.title} 
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-0 left-0 p-8 md:p-16">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-serif font-bold mb-4"
          >
            {room.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-2xl font-light opacity-90"
          >
            ${room.price} <span className="text-sm font-bold uppercase tracking-widest">/ Night</span>
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-16">
        {/* Details */}
        <div className="lg:col-span-2 space-y-12">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold mb-6 text-primary">Description</h2>
            <p className="text-slate-300 text-lg leading-relaxed">{room.description}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-serif font-bold mb-6 text-primary">Features & Amenities</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {room.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-slate-300">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-3xl font-serif font-bold mb-6 text-primary">Gallery</h2>
            <div className="grid grid-cols-2 gap-4">
              {room.images.map((img, idx) => (
                <div key={idx} className="relative h-64 rounded-lg overflow-hidden">
                  <Image src={img} alt={`${room.title} ${idx + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Booking Sidebar */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="lg:col-span-1"
        >
          <div className="sticky top-32 bg-surface-navy/50 border border-white/10 p-8 rounded-xl backdrop-blur-md">
            <h3 className="text-2xl font-serif font-bold mb-6">Reserve Your Stay</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-2">
                <DatePicker 
                  label="Check In" 
                  date={checkIn} 
                  setDate={setCheckIn} 
                  placeholder="Select Date"
                />
                <DatePicker 
                  label="Check Out" 
                  date={checkOut} 
                  setDate={setCheckOut} 
                  placeholder="Select Date"
                  align="right"
                />
              </div>
              <div className="bg-background-dark/50 rounded-lg p-3 px-4 border border-white/10 hover:border-primary/30 transition-colors">
                <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1">Guests</label>
                <select className="w-full bg-transparent border-none text-white focus:ring-0 p-0 text-sm font-medium">
                  <option className="bg-background-dark">2 Adults</option>
                  <option className="bg-background-dark">1 Adult</option>
                  <option className="bg-background-dark">Family</option>
                </select>
              </div>
              <button className="w-full bg-primary text-background-dark font-bold uppercase tracking-widest py-4 rounded hover:bg-white transition-colors mt-4">
                Check Availability
              </button>
            </form>
            <p className="text-center text-xs text-slate-500 mt-4">Best Rate Guaranteed</p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
