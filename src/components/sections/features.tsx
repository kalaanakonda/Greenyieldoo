import TvlCard from '@/components/feature-cards/tvl-card';
import ApyCard from '@/components/feature-cards/apy-card';
import AuditCard from '@/components/feature-cards/audit-card';
import TpsCard from '@/components/feature-cards/tps-card';
import YieldCard from '@/components/feature-cards/yield-card';

export default function Features() {
  return (
    <section id="features" className="py-24 pb-32 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]">
        <div className="md:col-span-2 md:row-span-2">
            <TvlCard />
        </div>
        <ApyCard />
        <AuditCard />
        <TpsCard />
        <div className="md:col-span-2">
            <YieldCard />
        </div>
      </div>
    </section>
  );
}
