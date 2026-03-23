'use client';

import { useRouter } from 'next/navigation';

export default function BackButton({ className = '', label = 'Back' }: { className?: string, label?: string }) {
  const router = useRouter();

  return (
    <button 
      onClick={() => router.back()} 
      className={`flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity ${className}`}
    >
      <span className="material-symbols-outlined text-lg">arrow_back</span>
      {label}
    </button>
  );
}
