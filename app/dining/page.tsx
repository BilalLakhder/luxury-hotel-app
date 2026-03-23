'use client';

import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';

import BackButton from '@/components/ui/back-button';

export default function DiningPage() {
  return (
    <main className="min-h-screen bg-background-dark text-white">
      <Navbar />
      
      <div className="relative min-h-screen flex flex-col md:flex-row">
        <div className="absolute top-24 left-6 z-50 md:left-12">
           <BackButton className="text-white bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-black/40 border border-white/10" />
        </div>
        {/* Dining Section */}
        <div className="relative flex-1 h-[50vh] md:h-screen group overflow-hidden">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjVW-9ahbEJIkZRjIvhQxVTyIgI84iGHvmt4LVO8VSKqfWTI0GQ6k0vwkSnQ5-7QMXkyfDIhh5FvQCIRtIlBlagC6EAj_SkSuCNJ8mQ9-62CVnRtavgqMVTCCdEquawDr5xXvnfvkkQOENQYdK-TErLi85DaS9eCz-M0piwG2JT6Fy7vIjsav7TP8rOMfDqiCMxpGkiimdPmZrSfSR9Y2eZZ6b8-firSazNlBYu_f5ZBBmXzek2-FEChT7frHTk4pHwe0c2YjFCGe0" 
            alt="Fine Dining" 
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4"
            >
              Gastronomy
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl font-serif font-bold text-white mb-8"
            >
              The Gilded Palate
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link href="/menu" className="bg-white text-background-dark hover:bg-primary px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1">
                View Menu
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Spa Section */}
        <div className="relative flex-1 h-[50vh] md:h-screen group overflow-hidden">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsm7H2-DH9m5jwIkho4sD3GWgDGsFCIAHnJYGQIvJzJ07siKwnwybOOWJ0i5yUMk95_3OUnw0_HFVUlonAFE3ulBZpWCZOSc-NyIBqs3yRm684HovdDG1X_13jtvNwFr1EpS1Brz3CW9C0NtxH4sD8b5wPCZZsekZshrgYH-OMO48mE548cS9vpsfGHqfhPbSPO5TnH4_Hms99-v2rfpST0ZdwZnnmMmA4gtKH9vFAbQq36pf1wLxb-e6_41Zpghlah3k27rlJkoDo" 
            alt="Serenity Spa" 
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500"></div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-10">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4"
            >
              Wellness
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl font-serif font-bold text-white mb-8"
            >
              Serenity Spa
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Link href="/spa" className="bg-white text-background-dark hover:bg-primary px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1">
                Explore Spa
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
