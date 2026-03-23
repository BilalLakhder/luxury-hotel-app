'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { format } from 'date-fns';
import Image from 'next/image';
import { DatePicker } from '@/components/ui/date-picker';

export default function Hero() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState('2 Adults');
  const [isGuestsOpen, setIsGuestsOpen] = useState(false);
  
  const handleSearch = () => {
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', format(checkIn, 'yyyy-MM-dd'));
    if (checkOut) params.set('checkOut', format(checkOut, 'yyyy-MM-dd'));
    if (guests) params.set('guests', guests);
    router.push(`/rooms?${params.toString()}`);
  };

  return (
    <section className="w-full relative h-screen min-h-[700px] flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHQdcR4tapmgwUZBsEBGzl1d6OYksZQTr6ZtG9QcUdKulirVxeKAUy9uBWvDwVgTed9-q5mIeptxDsmcSWz-U3LPuaW8sLOwDTS4VorDH6ds-7pXwGBjDzHEh-G8nNd53I5_03e4EYpXpl9dhfA_mbgl2At8RAmb4tZ2JOmxSpSSpZUgaZ5Z1L6sFfvFnQWpgeJiz9SDup0pEWR41QjqTKKSp-tUJqkj9uh4-RXPTrSfYdo02kqBAid6EbWKxHG-0DhuisD1v9u7nl"
          alt="The Grand Heritage Exterior"
          fill
          className="object-cover"
          priority
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-black/30"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl px-4 mt-[-5vh]">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-6 block"
        >
          Established 1920
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white text-6xl md:text-8xl font-serif font-black leading-tight tracking-tight mb-8"
        >
          Our Legacy of <span className="text-primary italic font-serif">Luxury</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-slate-200 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Discover the rich history, the architectural marvels, and the dedicated team that have made The Grand Heritage a beacon of hospitality for over a century.
        </motion.p>

        {/* Booking Widget (Pinnacle Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="w-full max-w-5xl mx-auto bg-surface-dark/80 backdrop-blur-xl border border-white/10 p-3 rounded-xl shadow-2xl"
        >
          <form className="flex flex-col lg:flex-row gap-2" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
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
            />
            <div className="relative flex-1 bg-background-dark/50 rounded-lg p-3 px-4 border border-white/10 hover:border-primary/30 transition-colors group cursor-pointer text-left">
              <div 
                className="w-full h-full flex flex-col justify-center"
                onClick={() => setIsGuestsOpen(!isGuestsOpen)}
              >
                <label className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-1 group-hover:text-primary cursor-pointer">Guests</label>
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">person</span>
                    <span className="text-sm font-medium">{guests}</span>
                  </div>
                  <span className={`material-symbols-outlined text-slate-400 text-sm transition-transform duration-200 ${isGuestsOpen ? 'rotate-180' : ''}`}>expand_more</span>
                </div>
              </div>
              
              {isGuestsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsGuestsOpen(false)}></div>
                  <motion.ul 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-[calc(100%+0.5rem)] left-0 w-full bg-surface-dark border border-white/10 rounded-lg shadow-xl py-2 z-50 overflow-hidden backdrop-blur-xl"
                  >
                    {['2 Adults', '1 Adult', 'Family (2A, 2C)'].map((option) => (
                      <li 
                        key={option}
                        className={`px-4 py-3 text-sm text-white hover:bg-white/5 cursor-pointer flex items-center justify-between transition-colors ${guests === option ? 'text-primary bg-white/5' : ''}`}
                        onClick={() => {
                          setGuests(option);
                          setIsGuestsOpen(false);
                        }}
                      >
                        <span>{option}</span>
                        {guests === option && <span className="material-symbols-outlined text-primary text-sm">check</span>}
                      </li>
                    ))}
                  </motion.ul>
                </>
              )}
            </div>
            <button type="submit" className="bg-primary hover:bg-primary-dark text-background-dark font-bold uppercase tracking-wider text-sm px-8 py-4 lg:py-0 rounded-lg transition-all flex items-center justify-center gap-2 lg:w-auto w-full">
              <span>Search</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
