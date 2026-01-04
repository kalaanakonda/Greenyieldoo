import { CircleDollarSign } from 'lucide-react';

export default function YieldCard() {
  return (
    <div className="glass-card rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 group h-full">
      <div className="w-24 h-24 flex-shrink-0 yield-icon-container relative rounded-2xl flex items-center justify-center bg-black/40">
        <div className="scan-bar"></div>
        <CircleDollarSign className="w-10 h-10 text-white relative z-10" strokeWidth={1.5} />
      </div>
      <div>
        <h3 className="text-xl font-headline text-white mb-2">Automated Yield Arbitrage</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">Our smart-routing engine scans 40+ decentralized exchanges to find the highest risk-adjusted yield for your stablecoins every second.</p>
      </div>
    </div>
  );
}
