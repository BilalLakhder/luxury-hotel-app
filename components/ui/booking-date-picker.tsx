'use client';

import { useState, useEffect, useRef, Dispatch, SetStateAction } from 'react';
import { format, addDays } from 'date-fns';
import { DayPicker, DateRange } from 'react-day-picker';
import { motion, AnimatePresence } from 'motion/react';

interface BookingDatePickerProps {
  dateRange?: DateRange | undefined;
  onDateRangeChange?: Dispatch<SetStateAction<DateRange | undefined>> | ((range: DateRange | undefined) => void);
  className?: string;
}

export default function BookingDatePicker({ dateRange, onDateRangeChange, className }: BookingDatePickerProps) {
  const [internalRange, setInternalRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 3),
  });
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const range = dateRange !== undefined ? dateRange : internalRange;

  const handleSelect = (newRange: DateRange | undefined) => {
    if (onDateRangeChange) {
      onDateRangeChange(newRange);
    } else {
      setInternalRange(newRange);
    }
  };

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className || ''}`} ref={containerRef}>
      <div className="grid grid-cols-2 gap-2">
        <div 
          onClick={() => setIsOpen(true)} 
          className={`cursor-pointer group bg-white/5 border ${isOpen ? 'border-primary/50' : 'border-white/10'} rounded-lg p-3 hover:bg-white/10 transition-all duration-300 flex justify-between items-center`}
        >
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1 group-hover:text-primary/70 transition-colors">Check In</span>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">calendar_today</span>
              <span className="font-bold text-sm text-white/90">{range?.from ? format(range.from, 'MMM dd, yyyy') : 'Select Date'}</span>
            </div>
          </div>
          <span className="material-symbols-outlined text-white/30 text-lg group-hover:text-primary transition-colors">expand_more</span>
        </div>
        
        <div 
          onClick={() => setIsOpen(true)} 
          className={`cursor-pointer group bg-white/5 border ${isOpen ? 'border-primary/50' : 'border-white/10'} rounded-lg p-3 hover:bg-white/10 transition-all duration-300 flex justify-between items-center`}
        >
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1 group-hover:text-primary/70 transition-colors">Check Out</span>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">event</span>
              <span className="font-bold text-sm text-white/90">{range?.to ? format(range.to, 'MMM dd, yyyy') : 'Select Date'}</span>
            </div>
          </div>
          <span className="material-symbols-outlined text-white/30 text-lg group-hover:text-primary transition-colors">expand_more</span>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-50 mt-2 p-4 bg-surface-dark border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl flex justify-center w-auto min-w-[300px]"
          >
            <DayPicker
              mode="range"
              selected={range}
              onSelect={handleSelect}
              numberOfMonths={1}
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
                range_middle: "aria-selected:bg-primary/10 aria-selected:text-primary rounded-none",
                hidden: "invisible",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
