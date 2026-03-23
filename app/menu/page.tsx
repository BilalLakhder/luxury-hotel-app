'use client';

import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Image from 'next/image';
import { motion } from 'motion/react';

import BackButton from '@/components/ui/back-button';

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-background-dark text-white">
      <Navbar />
      
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute top-28 left-6 z-50 md:left-12">
           <BackButton className="text-white bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-black/40 border border-white/10" />
        </div>
        <div className="absolute inset-0">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjVW-9ahbEJIkZRjIvhQxVTyIgI84iGHvmt4LVO8VSKqfWTI0GQ6k0vwkSnQ5-7QMXkyfDIhh5FvQCIRtIlBlagC6EAj_SkSuCNJ8mQ9-62CVnRtavgqMVTCCdEquawDr5xXvnfvkkQOENQYdK-TErLi85DaS9eCz-M0piwG2JT6Fy7vIjsav7TP8rOMfDqiCMxpGkiimdPmZrSfSR9Y2eZZ6b8-firSazNlBYu_f5ZBBmXzek2-FEChT7frHTk4pHwe0c2YjFCGe0" 
            alt="Fine Dining" 
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-4"
          >
            The Gilded Palate
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-primary text-lg uppercase tracking-widest"
          >
            Culinary Excellence
          </motion.p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-serif font-bold mb-4">Seasonal Tasting Menu</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our executive chef has curated a journey through local flavors and international techniques.
            Each dish is a masterpiece designed to delight the senses.
          </p>
        </motion.div>

        <div className="space-y-16">
          {/* Appetizers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-serif text-primary border-b border-primary/20 pb-4 mb-8">Starters</h3>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <MenuItem 
                title="Truffle Wagyu Carpaccio" 
                price="32" 
                description="Shaved black winter truffle, 24k gold leaf, aged parmesan crisps, and cold-pressed olive oil emulsion."
              />
              <MenuItem 
                title="Hokkaido Scallops" 
                price="28" 
                description="Pan-seared scallops, parsnip silk, crispy pancetta, and a vibrant herb-infused citrus oil."
              />
              <MenuItem 
                title="Foie Gras Terrine" 
                price="34" 
                description="House-made terrine with fig jam, toasted brioche, and a balsamic reduction."
              />
              <MenuItem 
                title="Lobster Bisque" 
                price="26" 
                description="Rich and creamy bisque with chunks of fresh lobster, cognac, and chives."
              />
            </div>
          </motion.div>

          {/* Mains */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-serif text-primary border-b border-primary/20 pb-4 mb-8">Main Courses</h3>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <MenuItem 
                title="Herb-Crusted Lamb Rack" 
                price="58" 
                description="Provencal herb crust, mint pea purée, fondant potatoes, and a rich red wine reduction."
              />
              <MenuItem 
                title="Saffron Butter Lobster" 
                price="65" 
                description="Atlantic lobster tail poached in saffron butter, served over creamy Carnaroli risotto."
              />
              <MenuItem 
                title="Miso Glazed Black Cod" 
                price="52" 
                description="Sustainably sourced black cod marinated in sweet miso, served with bok choy and ginger dashi."
              />
              <MenuItem 
                title="Wild Mushroom Risotto" 
                price="42" 
                description="Arborio rice with porcini, chanterelle, and truffle oil, finished with aged parmesan."
              />
            </div>
          </motion.div>

          {/* Desserts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-serif text-primary border-b border-primary/20 pb-4 mb-8">Desserts</h3>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <MenuItem 
                title="Grand Cru Chocolate Dome" 
                price="22" 
                description="Dark chocolate shell, hazelnut praline, and warm salted caramel sauce pour-over."
              />
              <MenuItem 
                title="Vanilla Bean Panna Cotta" 
                price="18" 
                description="Tahitian vanilla bean, wild berry coulis, and delicate honeycomb brittle."
              />
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function MenuItem({ title, price, description }: { title: string, price: string, description: string }) {
  return (
    <div className="group">
      <div className="flex justify-between items-baseline mb-2">
        <h4 className="text-xl font-bold group-hover:text-primary transition-colors">{title}</h4>
        <span className="text-primary font-bold text-lg">${price}</span>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
