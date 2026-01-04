import Header from '@/components/layout/header';
import Hero from '@/components/sections/hero';
import TrustedBy from '@/components/sections/trusted-by';
import Features from '@/components/sections/features';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="bg-background relative z-20">
          <TrustedBy />
          <Features />
        </div>
      </main>
    </>
  );
}
