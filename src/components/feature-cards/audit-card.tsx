"use client";

import { ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

const GRID_SIZE = 36;

export default function AuditCard() {
  const [squares, setSquares] = useState<number[]>([]);

  useEffect(() => {
    // Pre-generate the array of squares to avoid direct DOM manipulation in useEffect
    if (squares.length === 0) {
      setSquares(Array.from(Array(GRID_SIZE).keys()));
    }
  }, [squares.length]);

  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col justify-center items-center text-center group h-full">
      <div className="audit-grid">
        {squares.map((i) => (
          <div
            key={i}
            className="audit-square"
            style={{ animationDelay: `${i * 0.05}s` }}
          />
        ))}
      </div>
      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3 z-10">
        <ShieldCheck className="w-5 h-5 text-primary" />
      </div>
      <span className="text-[10px] uppercase tracking-widest text-white z-10">Full Audit</span>
      <span className="text-[9px] text-muted-foreground mt-1 z-10">By Certik & OpenZeppelin</span>
    </div>
  );
}
