export default function TvlCard() {
  return (
    <div className="glass-card tvl-card rounded-3xl p-8 flex flex-col justify-between group h-full">
      <div className="absolute inset-0 z-0 opacity-60 transform-gpu translate-x-1/4 translate-y-1/4 transition-opacity duration-500 group-hover:opacity-100">
          <div data-us-project="XGRgoFHKywomjK965oth"></div>
      </div>
      <div className="relative z-10 pointer-events-none">
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-2 block">Total Value Locked</span>
          <h2 className="text-6xl font-headline text-white tracking-tight">$842.1M</h2>
      </div>
      <div className="flex items-end justify-between relative z-10 pointer-events-none">
          <p className="text-xs text-muted-foreground max-w-[200px]">Institutional capital flowing through 12 cross-chain liquidity vaults.</p>
      </div>
    </div>
  );
}
