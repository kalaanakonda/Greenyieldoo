import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const logos = PlaceHolderImages.filter(img => ["btc", "eth", "sol", "usdc", "usdt", "link", "matic", "aave"].includes(img.id));

// Duplicate logos for seamless animation
const tickerLogos = [...logos, ...logos];

const LogoItem = ({ logo, index }: { logo: typeof logos[0], index: number }) => (
  <div className="ticker-item" key={`${logo.id}-${index}`}>
    <Image
      src={logo.imageUrl}
      alt={logo.description}
      width={logo.id === 'sol' ? 20 : 24}
      height={logo.id === 'sol' ? 20 : 24}
      className="logo-grayscale"
      data-ai-hint={logo.imageHint}
    />
  </div>
);

export default function TrustedBy() {
  return (
    <div className="w-full pt-6 pb-16 border-t border-white/5 bg-black flex items-center overflow-hidden whitespace-nowrap">
      <div className="flex-shrink-0 px-8 relative z-10 bg-black">
        <p className="text-[9px] uppercase tracking-[0.4em] text-foreground opacity-30">
          Trusted by industry leaders
        </p>
      </div>
      <div className="flex-grow overflow-hidden mask-fade-left">
        <div className="ticker-container">
          {tickerLogos.map((logo, index) => (
            <LogoItem key={`${logo.id}-${index}`} logo={logo} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
