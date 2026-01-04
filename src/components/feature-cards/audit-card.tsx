"use client";

import { ShieldCheck } from 'lucide-react';
import { useEffect, useRef } from 'react';

export default function AuditCard() {
  const gridRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const grid = gridRef.current;
    if (grid && grid.childElementCount === 0) { // Only run once
      for (let i = 0; i < 36; i++) {
        const square = document.createElement('div');
        square.className = 'audit-square';
        square.style.animationDelay = (i * 0.05) + 's';
        grid.appendChild(square);
      }
    }
  }, []);

  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col justify-center items-center text-center group h-full">
      <div ref={gridRef} className="audit-grid"></div>
      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3 z-10">
        <ShieldCheck className="w-5 h-5 text-primary" />
      </div>
      <span className="text-[10px] uppercase tracking-widest text-white z-10">Full Audit</span>
      <span className="text-[9px] text-muted-foreground mt-1 z-10">By Certik & OpenZeppelin</span>
    </div>
  );
}
