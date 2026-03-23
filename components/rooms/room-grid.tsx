'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import RoomDetailModal from './room-detail-modal';

export interface Room {
  title: string;
  price: string;
  originalPrice?: string;
  details: string;
  description: string;
  image: string;
  tag: string;
  amenities: string[];
}

export default function RoomGrid({ rooms }: { rooms: Room[] }) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  const openModal = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  const toggleFavorite = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    if (favorites.includes(title)) {
      setFavorites(favorites.filter(t => t !== title));
    } else {
      setFavorites([...favorites, title]);
    }
  };

  if (rooms.length === 0) {
    return (
      <div className="text-center py-20">
        <h3 className="text-2xl font-serif text-white mb-2">No suites found</h3>
        <p className="text-white/60">Try adjusting your filters to see more options.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {rooms.map((room, index) => (
          <motion.div 
            key={room.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group flex flex-col bg-surface-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-primary/5"
          >
            <div className="relative h-[250px] w-full overflow-hidden">
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className={`text-background-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm ${room.tag === 'Best Seller' || room.tag === 'Romantic' ? 'bg-white' : 'bg-primary/90'}`}>
                  {room.tag}
                </span>
              </div>
              <div 
                className="relative w-full h-full transition-transform duration-700 group-hover:scale-105 cursor-pointer" 
                onClick={() => openModal(room)}
              >
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 pointer-events-none"></div>
              <button 
                className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md hover:bg-white/20 p-2 rounded-full text-white transition-colors z-20"
                onClick={(e) => toggleFavorite(e, room.title)}
                aria-label={favorites.includes(room.title) ? "Remove from favorites" : "Add to favorites"}
              >
                <span 
                  className={`material-symbols-outlined transition-colors ${favorites.includes(room.title) ? 'text-red-500' : ''}`}
                  style={{ fontVariationSettings: favorites.includes(room.title) ? '"FILL" 1' : '"FILL" 0' }}
                >
                  {favorites.includes(room.title) ? 'favorite' : 'favorite_border'}
                </span>
              </button>
            </div>
            
            <div className="flex flex-col flex-grow p-6 gap-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 
                    className="text-white text-2xl font-display font-bold mb-1 group-hover:text-primary transition-colors cursor-pointer"
                    onClick={() => openModal(room)}
                  >
                    {room.title}
                  </h3>
                  <p className="text-white/50 text-sm">{room.details}</p>
                </div>
              </div>
              <p className="text-white/70 text-sm line-clamp-2">{room.description}</p>
              
              {/* Amenities Preview */}
              <div className="flex gap-4 text-white/60 py-2 border-t border-white/5 mt-auto">
                {room.amenities.map(icon => (
                  <div key={icon} className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">{icon}</span>
                  </div>
                ))}
                <span 
                  className="text-xs self-center ml-auto text-primary cursor-pointer hover:underline"
                  onClick={() => openModal(room)}
                >
                  More +
                </span>
              </div>
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex flex-col">
                  {room.originalPrice ? (
                    <span className="text-white/40 text-xs line-through">{room.originalPrice}</span>
                  ) : (
                     <span className="text-white/40 text-xs">&nbsp;</span>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span className="text-primary text-xl font-bold">{room.price}</span>
                    <span className="text-white/40 text-xs">/ night</span>
                  </div>
                </div>
                <button 
                  onClick={() => openModal(room)}
                  className="bg-primary hover:bg-white text-background-dark font-bold py-2 px-5 rounded text-sm transition-colors uppercase tracking-wide"
                >
                  View Details
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <RoomDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        room={selectedRoom} 
      />
    </>
  );
}
