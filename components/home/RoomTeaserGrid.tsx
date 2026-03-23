'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';

const rooms = [
  { 
    title: 'Ocean Suite', 
    slug: 'ocean-suite',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjVW-9ahbEJIkZRjIvhQxVTyIgI84iGHvmt4LVO8VSKqfWTI0GQ6k0vwkSnQ5-7QMXkyfDIhh5FvQCIRtIlBlagC6EAj_SkSuCNJ8mQ9-62CVnRtavgqMVTCCdEquawDr5xXvnfvkkQOENQYdK-TErLi85DaS9eCz-M0piwG2JT6Fy7vIjsav7TP8rOMfDqiCMxpGkiimdPmZrSfSR9Y2eZZ6b8-firSazNlBYu_f5ZBBmXzek2-FEChT7frHTk4pHwe0c2YjFCGe0' 
  },
  { 
    title: 'Garden Villa', 
    slug: 'garden-villa',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsm7H2-DH9m5jwIkho4sD3GWgDGsFCIAHnJYGQIvJzJ07siKwnwybOOWJ0i5yUMk95_3OUnw0_HFVUlonAFE3ulBZpWCZOSc-NyIBqs3yRm684HovdDG1X_13jtvNwFr1EpS1Brz3CW9C0NtxH4sD8b5wPCZZsekZshrgYH-OMO48mE548cS9vpsfGHqfhPbSPO5TnH4_Hms99-v2rfpST0ZdwZnnmMmA4gtKH9vFAbQq36pf1wLxb-e6_41Zpghlah3k27rlJkoDo' 
  },
  { 
    title: 'Royal Penthouse', 
    slug: 'royal-penthouse',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuDngPOEPbpnS1ult7ONuvHf3Iz72tKF_VsrDL06p8lxnlschG8LP3GPBTw0ovQs73KtUoJYIS9oLsXnXma0DioBisKj9-1GWSW9AaVZnS_6RbnsDrF32-Eu_ko6FybXBZ42-bKAdZUJBc0_k7oMNMfHVL2SfdCIMYcKirEpvmazigP-8hpq4vAocQ8xMfr7CtXU1MuXdW0W6Wd0NosEWP4XYbu7wZIyHD60H-NZTRQny1tqa0JT59C5QYzWx8Kl_TzPvUfUf9IsaF' 
  }
];

export default function RoomTeaserGrid() {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (e: React.MouseEvent, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorites.includes(title)) {
      setFavorites(favorites.filter(t => t !== title));
    } else {
      setFavorites([...favorites, title]);
    }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <div key={room.title} className="group relative h-[400px] overflow-hidden rounded-lg block">
          <Link href={`/rooms/${room.slug}`} className="absolute inset-0 z-10">
            <span className="sr-only">View {room.title}</span>
          </Link>
          
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
            <Image
              src={room.img}
              alt={room.title}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none"></div>
          
          <button 
            onClick={(e) => toggleFavorite(e, room.title)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-white/20 transition-all cursor-pointer"
            aria-label={favorites.includes(room.title) ? "Remove from favorites" : "Add to favorites"}
          >
            <span 
              className={`material-symbols-outlined transition-colors ${favorites.includes(room.title) ? 'text-red-500' : ''}`}
              style={{ fontVariationSettings: favorites.includes(room.title) ? '"FILL" 1' : '"FILL" 0' }}
            >
              {favorites.includes(room.title) ? 'favorite' : 'favorite_border'}
            </span>
          </button>

          <div className="absolute bottom-6 left-6 pointer-events-none">
            <h3 className="text-2xl font-serif font-bold text-white mb-2">{room.title}</h3>
            <span className="text-primary text-sm font-bold uppercase tracking-wider group-hover:underline">Explore</span>
          </div>
        </div>
      ))}
    </div>
  );
}
