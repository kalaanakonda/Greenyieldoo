"use client";

import { ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';

const GRID_SIZE = 6; // 6x6 grid

export default function AuditCard() {
  const [squares, setSquares] = useState<number[]>([]);

  useEffect(() => {
    const newSquares = [];
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        // Calculate distance from center for staggered delay
        const centerX = (GRID_SIZE - 1) / 2;
        const centerY = (GRID_SIZE - 1) / 2;
        const distance = Math.sqrt(Math.pow(i - centerX, 2) + Math.pow(j - centerY, 2));
        newSquares.push(distance);
      }
    }
    setSquares(newSquares);
  }, []);

  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col justify-center items-center text-center group h-full">
      <div className="audit-grid">
        {squares.map((distance, i) => (
          <div
            key={i}
            className="audit-square"
            style={{ animationDelay: `${distance * 0.08}s` }}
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
