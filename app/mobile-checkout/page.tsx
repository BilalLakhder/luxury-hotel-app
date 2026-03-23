'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function MobileCheckoutPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-background-dark text-white font-sans pb-24">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-white/10 px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-lg font-bold uppercase tracking-widest">Checkout</h1>
        <div className="w-6"></div> {/* Spacer */}
      </header>

      {/* Progress Bar */}
      <div className="w-full bg-white/10 h-1">
        <div 
          className="bg-primary h-full transition-all duration-300" 
          style={{ width: `${(step / 3) * 100}%` }}
        ></div>
      </div>

      <main className="p-4 space-y-6">
        {/* Step 1: Guest Info */}
        {step === 1 && (
          <section className="space-y-6 animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-serif font-bold">Guest Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-primary font-bold mb-2">Full Name</label>
                <input className="w-full bg-surface-navy/50 border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs uppercase text-primary font-bold mb-2">Email</label>
                <input className="w-full bg-surface-navy/50 border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none" placeholder="john@example.com" type="email" />
              </div>
              <div>
                <label className="block text-xs uppercase text-primary font-bold mb-2">Phone</label>
                <input className="w-full bg-surface-navy/50 border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none" placeholder="+1 (555) 000-0000" type="tel" />
              </div>
            </div>
          </section>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <section className="space-y-6 animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-serif font-bold">Payment</h2>
            <div className="bg-surface-navy/30 p-4 rounded-xl border border-primary/20 mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-slate-400">Total Amount</span>
                <span className="text-xl font-bold text-primary">$2,825.00</span>
              </div>
              <div className="text-xs text-slate-500">Includes taxes and fees</div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase text-primary font-bold mb-2">Card Number</label>
                <div className="relative">
                  <input className="w-full bg-surface-navy/50 border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none pl-12" placeholder="0000 0000 0000 0000" />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">credit_card</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase text-primary font-bold mb-2">Expiry</label>
                  <input className="w-full bg-surface-navy/50 border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none" placeholder="MM/YY" />
                </div>
                <div>
                  <label className="block text-xs uppercase text-primary font-bold mb-2">CVV</label>
                  <input className="w-full bg-surface-navy/50 border border-white/10 rounded-lg p-4 text-white focus:border-primary outline-none" placeholder="123" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <section className="space-y-6 animate-in slide-in-from-right duration-300 text-center pt-10">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl text-primary">check_circle</span>
            </div>
            <h2 className="text-3xl font-serif font-bold">Booking Confirmed!</h2>
            <p className="text-slate-400">Your reservation at The Grand Heritage has been secured.</p>
            
            <div className="bg-surface-navy/50 rounded-xl p-6 mt-8 text-left border border-white/5">
              <div className="flex gap-4 mb-4 border-b border-white/10 pb-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                  <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfp1wtR-2eR-OZs2T52V-vn0F3n6ZVu5v02NFOWK4obDGEtio0AsHxrFIagFhjq1UuGwBzaZCHxJFVCb3c3srIVrvuwojNDhdQy5UchMVn_JyfERLuNdxgd6zDS9BHeqPBDxUxUh9ub-oEABMi9Sf1QnsY1JrOqt4mzQOOXr_tSYiPmVIVj8PXVXO1JR5CN-B97hL97bnKeGqIAkQ5lbb0Z2ZN_s9xQkniZJw32HoOtmjMTWoWK5EowGNTwjYVZ6c6DEQX86sj3iK1" alt="Room" fill className="object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Presidential Suite</h3>
                  <p className="text-xs text-primary">Oct 24 - Oct 26</p>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Booking ID</span>
                <span className="text-white font-mono">#GH-8829</span>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-surface-navy border-t border-white/10 p-4">
        {step < 3 ? (
          <div className="flex flex-col gap-3">
            <button 
              onClick={() => setStep(step + 1)}
              className="w-full bg-primary text-background-dark font-bold uppercase tracking-widest py-4 rounded-lg active:scale-95 transition-transform"
            >
              {step === 1 ? 'Continue to Payment' : 'Complete Booking'}
            </button>
            <Link href="/" className="w-full text-center text-slate-400 text-xs uppercase tracking-widest py-2 active:opacity-70">
              Cancel Booking
            </Link>
          </div>
        ) : (
          <Link 
            href="/"
            className="block w-full bg-white/10 text-white text-center font-bold uppercase tracking-widest py-4 rounded-lg active:scale-95 transition-transform"
          >
            Back to Home
          </Link>
        )}
      </div>
    </div>
  );
}
