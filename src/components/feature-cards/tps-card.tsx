import { Zap } from 'lucide-react';

export default function TpsCard() {
  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col justify-between group h-full">
      <div className="flex justify-between items-start">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground">TPS Speed</span>
        <div className="relative w-10 h-10 flex items-center justify-center">
          <div className="energy-wave wave-1"></div>
          <div className="energy-wave wave-2"></div>
          <div className="energy-wave wave-3"></div>
          <Zap className="lightning-bolt w-6 h-6 text-primary" fill="currentColor" />
        </div>
      </div>
      <div>
        <h3 className="text-3xl font-headline text-white">65,000+</h3>
        <p className="text-[9px] text-muted-foreground mt-1">Transactions per second</p>
      </div>
    </div>
  );
}
