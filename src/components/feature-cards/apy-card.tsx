export default function ApyCard() {
  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col justify-center items-center text-center group h-full">
      <div className="absolute inset-0 z-0 flex items-end px-2 opacity-20 pointer-events-none text-primary">
        <svg className="w-full h-1/2" viewBox="0 0 100 40" preserveAspectRatio="none">
          <path className="graph-path" d="M0,40 C10,38 20,35 30,25 C40,15 50,18 60,10 C70,2 85,5 100,0" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <span className="text-[9px] uppercase tracking-widest text-muted-foreground mb-1 z-10">Average APY</span>
      <div className="text-4xl font-headline text-primary z-10">14.2%</div>
      <div className="text-[10px] text-primary/50 mt-1 z-10">↑ 2.1% this week</div>
    </div>
  );
}
