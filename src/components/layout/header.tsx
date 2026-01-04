import Link from 'next/link';
import { Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="w-full px-8 py-4 flex items-center justify-between relative z-50">
      <Link href="/" className="flex items-center gap-3 group cursor-pointer">
        <div className="relative w-7 h-7 flex items-center justify-center">
          <div className="absolute inset-0 bg-slate-400/20 rounded-md rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
          <Zap className="relative w-4 h-4 text-white" strokeWidth={2.5} />
        </div>
        <span className="text-lg tracking-tight font-headline">GreenYield</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        <Link href="#hero" className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Home</Link>
        <Link href="#features" className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Vaults</Link>
        <Link href="#features" className="text-[11px] font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest">Audit</Link>
      </nav>

      <div className="flex items-center gap-3">
        <Button variant="ghost" className="text-[11px] font-medium text-muted-foreground hover:text-white px-3 py-1.5 uppercase tracking-wider transition-colors h-auto">Log In</Button>
        <Button className="btn-green-shine text-white text-[11px] font-semibold px-4 py-2 rounded-md uppercase tracking-wider h-auto">Connect</Button>
      </div>
    </header>
  );
}
