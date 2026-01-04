import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-[72vh] flex flex-col items-center justify-center pt-16 md:pt-24 px-6">
      <div className="max-w-4xl w-full text-center z-20">
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6 hero-gradient-text leading-[1.1] tracking-tight mx-auto max-w-2xl">
          Money that moves <br/>at the speed of light.
        </h1>
        
        <p className="text-xs md:text-[13px] text-muted-foreground mb-14 mx-auto leading-relaxed max-w-xl">
          Experience instantaneous global transfers and automated yield generation. Our audited protocols ensure your capital is always working, as fast as the network allows.
        </p>

        <div className="flex flex-col items-center justify-center">
            <button className="group flex items-center gap-2.5 pl-6 pr-1.5 py-1.5 rounded-full font-bold text-[12px] uppercase tracking-[0.12em] transition-all btn-primary-inverted">
                <span className="relative z-10">Start Earning</span>
                <div className="relative z-10 w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center transition-transform duration-300">
                    <ArrowRight className="w-4 h-4 text-black" strokeWidth={2.5} />
                </div>
            </button>
        </div>
      </div>
    </section>
  );
}
