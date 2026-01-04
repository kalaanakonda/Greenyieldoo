"use client";

import { ScanLine } from 'lucide-react';
import { useEffect, useState } from 'react';

const GRID_SIZE = 6; 

export default function AuditCard() {
  const [squares, setSquares] = useState<number[]>([]);

  useEffect(() => {
    const newSquares = [];
    for (let i = 0; i < GRID_SIZE * GRID_SIZE; i++) {
      newSquares.push(i);
    }
    setSquares(newSquares);
  }, []);

  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col justify-center items-center text-center group h-full">
      <div className="audit-grid-plus">
        {squares.map((_, i) => (
          <div
            key={i}
            className="audit-plus"
            style={{ animationDelay: `${(i % GRID_SIZE) * 0.05 + Math.floor(i / GRID_SIZE) * 0.05}s` }}
          >+</div>
        ))}
      </div>
      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3 z-10">
        <ScanLine className="w-5 h-5 text-primary" />
      </div>
      <span className="text-[10px] uppercase tracking-widest text-white z-10">Real-Time Audits</span>
      <span className="text-[9px] text-muted-foreground mt-1 z-10">Continuous contract scanning</span>
    </div>
  );
}
