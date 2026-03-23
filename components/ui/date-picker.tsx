'use client';

import { useState, useRef, useEffect } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon } from 'lucide-react';
import 'react-day-picker/style.css';

interface DatePickerProps {
  label: string;
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  placeholder?: string;
  align?: 'left' | 'right';
}

export function DatePicker({ label, date, setDate, placeholder = "Pick a date", align = "left" }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDate(undefined);
  };

  const handleToday = (e: React.MouseEvent) => {
    e.stopPropagation();
    const today = new Date();
    setDate(today);
    setIsOpen(false);
  };

  return (
    <div className="relative flex-1" ref={containerRef}>
      <div 
        className={`
          h-full flex flex-col justify-center bg-background-dark/50 rounded-lg p-2.5 border transition-colors group cursor-pointer text-left relative z-10
          ${isOpen ? 'border-primary/50 bg-background-dark/80' : 'border-white/10 hover:border-primary/30'}
        `}
        onClick={() => setIsOpen(!isOpen)}
      >
        <label className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1 group-hover:text-primary cursor-pointer">
          {label}
        </label>
        <div className="flex items-center gap-1.5 text-white">
          <CalendarIcon className="text-primary w-3.5 h-3.5 shrink-0" />
          <span className={`text-[13px] font-medium truncate ${date ? 'text-white' : 'text-slate-400'}`}>
            {date ? format(date, 'MMM d, yyyy') : placeholder}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`absolute top-full mt-2 z-50 bg-[#1A1A1A] border border-white/10 rounded-xl shadow-2xl p-4 w-auto min-w-[300px] ${align === 'right' ? 'right-0' : 'left-0'}`}
          >
            <DayPicker
              mode="single"
              selected={date}
              onSelect={handleSelect}
              showOutsideDays
              className="p-0"
              classNames={{
                root: "relative",
                months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                month: "space-y-4",
                month_caption: "flex justify-center pt-1 relative items-center mb-4",
                caption_label: "text-base font-serif font-bold text-primary tracking-wide",
                nav: "absolute top-0 w-full flex justify-between z-10",
                button_previous: "h-8 w-8 bg-white/5 hover:bg-primary hover:text-background-dark rounded-full p-0 opacity-70 hover:opacity-100 transition-all text-white flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5 [&>svg]:fill-current [&>svg]:stroke-current",
                button_next: "h-8 w-8 bg-white/5 hover:bg-primary hover:text-background-dark rounded-full p-0 opacity-70 hover:opacity-100 transition-all text-white flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5 [&>svg]:fill-current [&>svg]:stroke-current",
                month_grid: "w-full border-collapse space-y-1",
                weekdays: "flex mb-2",
                weekday: "text-slate-400 rounded-md w-9 font-normal text-[0.8rem] uppercase tracking-wider",
                week: "flex w-full mt-1",
                day: "h-9 w-9 p-0 text-center text-sm relative [&:has([aria-selected])]:bg-primary/10 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                day_button: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-white/10 rounded-md transition-colors text-white text-sm flex items-center justify-center",
                selected: "bg-primary text-background-dark hover:bg-primary hover:text-background-dark focus:bg-primary focus:text-background-dark font-bold shadow-lg shadow-primary/20",
                today: "bg-white/5 text-primary font-bold border border-primary/30",
                outside: "text-slate-600 opacity-30",
                disabled: "text-slate-600 opacity-30",
                hidden: "invisible",
              }}
            />

            <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/10">
              <button 
                onClick={handleClear}
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                Clear
              </button>
              <button 
                onClick={handleToday}
                className="text-xs text-primary hover:text-primary/80 transition-colors font-medium"
              >
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
