'use client';

import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import RoomsHero from '@/components/rooms/hero';
import RoomGrid, { Room } from '@/components/rooms/room-grid';
import { motion } from 'motion/react';
import { useState, useMemo } from 'react';

const allRooms: Room[] = [
  {
    title: 'Presidential Ocean Suite',
    price: '$1,200',
    originalPrice: '$1,500',
    details: '1 King Bed • 1500 Sq Ft • Floor 24-30',
    description: 'Our finest suite offering panoramic ocean views, a private terrace, separate living area, and a marble bathroom with a soaking tub.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjVW-9ahbEJIkZRjIvhQxVTyIgI84iGHvmt4LVO8VSKqfWTI0GQ6k0vwkSnQ5-7QMXkyfDIhh5FvQCIRtIlBlagC6EAj_SkSuCNJ8mQ9-62CVnRtavgqMVTCCdEquawDr5xXvnfvkkQOENQYdK-TErLi85DaS9eCz-M0piwG2JT6Fy7vIjsav7TP8rOMfDqiCMxpGkiimdPmZrSfSR9Y2eZZ6b8-firSazNlBYu_f5ZBBmXzek2-FEChT7frHTk4pHwe0c2YjFCGe0',
    tag: 'Ocean View',
    amenities: ['wifi', 'bathtub', 'bed', 'ac_unit']
  },
  {
    title: 'Executive Garden Villa',
    price: '$850',
    details: '2 Queen Beds • 950 Sq Ft • Ground Floor',
    description: 'Direct access to our lush botanical gardens. Features a private patio, spacious work desk, and rainfall shower.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsm7H2-DH9m5jwIkho4sD3GWgDGsFCIAHnJYGQIvJzJ07siKwnwybOOWJ0i5yUMk95_3OUnw0_HFVUlonAFE3ulBZpWCZOSc-NyIBqs3yRm684HovdDG1X_13jtvNwFr1EpS1Brz3CW9C0NtxH4sD8b5wPCZZsekZshrgYH-OMO48mE548cS9vpsfGHqfhPbSPO5TnH4_Hms99-v2rfpST0ZdwZnnmMmA4gtKH9vFAbQq36pf1wLxb-e6_41Zpghlah3k27rlJkoDo',
    tag: 'Garden Access',
    amenities: ['wifi', 'spa', 'coffee_maker']
  },
  {
    title: 'Deluxe King Room',
    price: '$450',
    originalPrice: '$600',
    details: '1 King Bed • 550 Sq Ft • Floors 10-20',
    description: 'The perfect balance of comfort and style. Enjoy city skyline views, a plush king-sized bed, and modern entertainment systems.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8uwayg7idNJmKQzQls3rLQxUIyVJ96Ky-2-TB36WQTUVq-tLPh6k2glPf3L-n1qv1h1JfBPbaArPaaBwM1voEOGgCMC6xFooYG3rIY1fuXGJyiqWeH_1ftiR8l1Rg2tOuTPY2o6N9KUqvhNd3623Ct7llViqUuzhnGv9VtUkujqox_ZNCKmb7Z3KxRuNfkogpWsBO1BMDI5LM5_IJNmeKwNCN8Dx5iWIw3eOsXjV-vZp_Kro_mo95Vgo3QH02MadXUjUl5hj4Rl0N',
    tag: 'Best Seller',
    amenities: ['wifi', 'tv', 'local_bar']
  },
  {
    title: 'Royal Penthouse',
    price: '$5,000',
    details: '3 King Beds • 3200 Sq Ft • Top Floor',
    description: 'The pinnacle of luxury living. Features a private infinity pool, dedicated butler service, and 360-degree city views.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuDngPOEPbpnS1ult7ONuvHf3Iz72tKF_VsrDL06p8lxnlschG8LP3GPBTw0ovQs73KtUoJYIS9oLsXnXma0DioBisKj9-1GWSW9AaVZnS_6RbnsDrF32-Eu_ko6FybXBZ42-bKAdZUJBc0_k7oMNMfHVL2SfdCIMYcKirEpvmazigP-8hpq4vAocQ8xMfr7CtXU1MuXdW0W6Wd0NosEWP4XYbu7wZIyHD60H-NZTRQny1tqa0JT59C5QYzWx8Kl_TzPvUfUf9IsaF',
    tag: 'Panoramic',
    amenities: ['pool', 'concierge', 'kitchen']
  },
  {
    title: 'Two Bedroom Family Suite',
    price: '$950',
    originalPrice: '$1,100',
    details: '1 King, 2 Twins • 1100 Sq Ft • Floor 5-15',
    description: 'Spacious accommodation for the whole family. Includes a separate play area, two full bathrooms, and child-safe amenities.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPWEEM_-Fid5Vt-B2sSEvIruc3Fy9xONq5nM7LQqoS09qVTY0iD0actPGHu04Q3GcAYtxxjPNTd9oc9Nv4GnQc0yHdjnNQPCeH9xcmq_4snxBNruRJnE0mJAbwcGyCBUfrZK40WobX7Ip1XlO-__X-8y3OaRfvTKKYzcVR8RtfLVr5EVXJMSmpxQS-QxvJudSIXdujGH3L_etrfP-zU5W39pVSxZLkCEdVyz3qtYT-v1d2TiJYQxTjn_vGG80d2qDVmVcOBcO5HMpt',
    tag: 'Family Friendly',
    amenities: ['crib', 'videogame_asset', 'kitchen']
  },
  {
    title: 'Signature Honeymoon Suite',
    price: '$780',
    details: '1 King Bed • 800 Sq Ft • Sunset View',
    description: 'Designed for romance with an open-concept bath, fireplace, and a balcony perfectly positioned for sunset views.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9xVDnxlvgEyd9pvMPOO4ylhWm-cbxC3YBuTE7gudqQXywAVeEbAVCl2L6H0snFM1MYXNv2ssJ6uwGz78rMXHqCLQ6uwKvSUwK5sNWzLD8zxWKGKLtc8cGeddtJKAFage9R64N_nUQz7uToVKtWapY-Ibocy1KXSKJWWvYrsw3G6jznBnSPRQLhvwDWdjKJ3kB97hQbNoGeCsMpPoR1U-JVN8n0MF3Id8IxwUDshh3UbW2s8o0XYAKsI5wFOgS20hq1tTM-k2HL6SZ',
    tag: 'Romantic',
    amenities: ['fireplace', 'wine_bar', 'local_florist']
  }
];

import BackButton from '@/components/ui/back-button';

// ... imports

export default function RoomsPage() {
  const [activeFilter, setActiveFilter] = useState('All Suites');
  const [sortOption, setSortOption] = useState('Recommended');

  const filteredAndSortedRooms = useMemo(() => {
    let result = [...allRooms];

    // Filter
    if (activeFilter !== 'All Suites') {
      if (activeFilter === 'Ocean View') {
        result = result.filter(room => room.tag === 'Ocean View');
      } else if (activeFilter === 'Garden Access') {
        result = result.filter(room => room.tag === 'Garden Access');
      } else if (activeFilter === 'Penthouse') {
        result = result.filter(room => room.title.includes('Penthouse') || room.tag === 'Panoramic');
      } else if (activeFilter === 'Family') {
        result = result.filter(room => room.tag === 'Family Friendly');
      }
    }

    // Sort
    if (sortOption === 'Price: High to Low') {
      result.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
        const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
        return priceB - priceA;
      });
    } else if (sortOption === 'Price: Low to High') {
      result.sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, ''));
        const priceB = parseInt(b.price.replace(/[^0-9]/g, ''));
        return priceA - priceB;
      });
    }

    return result;
  }, [activeFilter, sortOption]);

  return (
    <main className="min-h-screen bg-background-dark">
      <Navbar />
      <div className="relative">
        <RoomsHero />
        <div className="absolute top-28 left-6 z-20 md:left-12">
          <BackButton className="text-white bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-black/40 border border-white/10" />
        </div>
      </div>
      
      <section className="py-20 px-6 max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6"
        >
          <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {['All Suites', 'Ocean View', 'Garden Access', 'Penthouse', 'Family'].map((filter, i) => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${activeFilter === filter ? 'bg-primary text-background-dark' : 'bg-surface-dark text-white hover:bg-white/10'}`}
              >
                {filter}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-white/60 text-sm relative">
            <span>Sort by:</span>
            <div className="relative group">
              <button className="bg-surface-dark border border-white/10 rounded-full px-4 py-2 text-white hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer">
                {sortOption}
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 bg-surface-dark border border-white/10 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                {['Recommended', 'Price: High to Low', 'Price: Low to High'].map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortOption(option)}
                    className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10 ${sortOption === option ? 'text-primary bg-primary/10' : 'text-white'}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <RoomGrid rooms={filteredAndSortedRooms} />
        </motion.div>
      </section>
      
      <Footer />
    </main>
  );
}
