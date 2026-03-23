'use client';

import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';

import BackButton from '@/components/ui/back-button';

export default function SpaPage() {
  return (
    <main className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute top-28 left-6 z-50 md:left-12">
           <BackButton className="text-white bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-black/40 border border-white/10" />
        </div>
        <div className="absolute inset-0">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsm7H2-DH9m5jwIkho4sD3GWgDGsFCIAHnJYGQIvJzJ07siKwnwybOOWJ0i5yUMk95_3OUnw0_HFVUlonAFE3ulBZpWCZOSc-NyIBqs3yRm684HovdDG1X_13jtvNwFr1EpS1Brz3CW9C0NtxH4sD8b5wPCZZsekZshrgYH-OMO48mE548cS9vpsfGHqfhPbSPO5TnH4_Hms99-v2rfpST0ZdwZnnmMmA4gtKH9vFAbQq36pf1wLxb-e6_41Zpghlah3k27rlJkoDo" 
            alt="Spa Sanctuary" 
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif font-light mb-6 tracking-wide"
          >
            Serenity Spa
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl md:text-2xl font-light tracking-widest uppercase opacity-90"
          >
            Restore. Rejuvenate. Revitalize.
          </motion.p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 px-6 bg-surface-light dark:bg-surface-dark">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block"
          >
            Our Philosophy
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight"
          >
            &quot;Wellness is not just a treatment, it&apos;s a journey back to yourself.&quot;
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-10 font-light"
          >
            Inspired by ancient healing traditions and modern science, our spa offers a sanctuary where time stands still. 
            From holistic massages to advanced skincare, every experience is tailored to your unique needs.
          </motion.p>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <TreatmentCard 
            title="Signature Massage" 
            price="180" 
            duration="90 min"
            description="A customized blend of Swedish, Deep Tissue, and Aromatherapy techniques to melt away tension."
            image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800"
            delay={0}
          />
          <TreatmentCard 
            title="Radiance Facial" 
            price="220" 
            duration="60 min"
            description="Advanced hydration and exfoliation using organic botanicals for a glowing complexion."
            image="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800"
            delay={0.2}
          />
          <TreatmentCard 
            title="Couples Retreat" 
            price="450" 
            duration="120 min"
            description="Side-by-side massages followed by a private soak in our aromatic hydrotherapy tub."
            image="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800"
            delay={0.4}
          />
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-24 bg-primary text-background-dark text-center">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-6">Begin Your Journey</h2>
            <p className="text-lg mb-8 opacity-90">Reservations are highly recommended. Please book at least 24 hours in advance.</p>
            <Link href="/contact" className="inline-block bg-background-dark text-white hover:bg-white hover:text-background-dark px-8 py-4 rounded-full font-bold uppercase tracking-widest transition-all">
              Book an Appointment
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TreatmentCard({ title, price, duration, description, image, delay }: { title: string, price: string, duration: string, description: string, image: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-white dark:bg-surface-navy rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
    >
      <div className="relative h-64 overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-serif font-bold">{title}</h3>
          <div className="text-right">
            <span className="block text-primary font-bold text-xl">${price}</span>
            <span className="text-xs text-slate-500 uppercase tracking-wider">{duration}</span>
          </div>
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
          {description}
        </p>
        <button className="text-primary font-bold uppercase tracking-widest text-sm hover:underline">
          View Details
        </button>
      </div>
    </motion.div>
  );
}
