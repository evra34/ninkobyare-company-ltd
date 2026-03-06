import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { LucideIcon } from 'lucide-react';
import { ChevronLeft, ChevronRight, Coffee, Factory, Flame, FlaskConical, PackageOpen } from 'lucide-react';

const galleryCategories = ['All', 'Export Bags', 'Machines', 'Roasters', 'Lab Tools', 'Accessories'];

const galleryItems = [
  { title: 'Jumbo Export Bags', category: 'Export Bags', desc: 'Durable woven polypropylene bags ready for shipping.', aspect: 'aspect-square' },
  { title: 'Jute Sacks', category: 'Export Bags', desc: 'Traditional jute bags with moisture-resistant liners.', aspect: 'aspect-[3/4]' },
  { title: 'Commercial Espresso', category: 'Machines', desc: 'High-volume espresso system in action at a cafe.', aspect: 'aspect-[4/3]' },
  { title: 'Drip Brew Station', category: 'Machines', desc: 'Industrial drip brewing for hotels and offices.', aspect: 'aspect-square' },
  { title: 'Home Espresso', category: 'Machines', desc: 'Compact home espresso maker with milk frother.', aspect: 'aspect-[3/4]' },
  { title: 'Sample Roaster', category: 'Roasters', desc: 'Artisan sample roaster for quality control batches.', aspect: 'aspect-[4/3]' },
  { title: 'Industrial Drum Roaster', category: 'Roasters', desc: 'Large-scale roasting equipment with PLC controls.', aspect: 'aspect-square' },
  { title: 'Moisture Meter', category: 'Lab Tools', desc: 'Digital moisture analyzer for green bean testing.', aspect: 'aspect-[3/4]' },
  { title: 'Cupping Session', category: 'Lab Tools', desc: 'Professional cupping setup for quality grading.', aspect: 'aspect-[4/3]' },
  { title: 'Barista Tools', category: 'Accessories', desc: 'Complete barista toolkit with tamper and pitcher.', aspect: 'aspect-square' },
  { title: 'Pour-over Kit', category: 'Accessories', desc: 'Elegant pour-over stand with V60 cone.', aspect: 'aspect-[3/4]' },
  { title: 'Vacuum Sealer', category: 'Accessories', desc: 'Commercial vacuum packer for airtight storage.', aspect: 'aspect-[4/3]' },
];

const colorMap: Record<string, string> = {
  'Export Bags': 'from-amber-800/40 to-amber-600/40',
  'Machines': 'from-zinc-700/40 to-zinc-500/40',
  'Roasters': 'from-orange-800/40 to-orange-600/40',
  'Lab Tools': 'from-teal-800/40 to-teal-600/40',
  'Accessories': 'from-violet-800/40 to-violet-600/40',
};

const categoryIcons: Record<string, LucideIcon> = {
  'Export Bags': PackageOpen,
  Machines: Factory,
  Roasters: Flame,
  'Lab Tools': FlaskConical,
  Accessories: Coffee,
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const heroAnim = useScrollAnimation();
  const gridAnim = useScrollAnimation();

  const filtered = activeCategory === 'All' ? galleryItems : galleryItems.filter((i) => i.category === activeCategory);
  const lightboxItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary/5 to-muted/50">
        <div ref={heroAnim.ref} className="container mx-auto px-4 text-center">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>Gallery</h1>
          <p className={`text-muted-foreground max-w-xl mx-auto ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Explore our equipment and products in action.
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {galleryCategories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? 'default' : 'outline'}
                size="sm"
                className={activeCategory === cat ? 'bg-accent text-accent-foreground' : ''}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <div ref={gridAnim.ref} className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filtered.map((item, i) => {
              const ItemIcon = categoryIcons[item.category] || Coffee;

              return (
                <div
                  key={`${item.title}-${activeCategory}`}
                  className={`break-inside-avoid group cursor-pointer overflow-hidden rounded-lg ${gridAnim.isVisible ? 'animate-scale-in' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.08 * i}s` }}
                  onClick={() => setLightboxIndex(i)}
                >
                  <div className={`relative ${item.aspect} bg-gradient-to-br ${colorMap[item.category] || 'from-muted to-muted/50'} flex items-center justify-center`}>
                    <ItemIcon className="h-16 w-16 text-white/70 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1 motion-safe:animate-[icon-float_4s_ease-in-out_infinite]" />
                    <div className="absolute inset-0 bg-amber-900/0 group-hover:bg-amber-900/30 transition-all duration-300 flex items-end">
                      <div className="w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-white font-heading font-semibold text-sm">{item.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Dialog open={lightboxIndex !== null} onOpenChange={() => setLightboxIndex(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          {lightboxItem && (
            <div>
              {(() => {
                const LightboxIcon = categoryIcons[lightboxItem.category] || Coffee;

                return (
                  <div className={`aspect-video bg-gradient-to-br ${colorMap[lightboxItem.category] || 'from-muted to-muted/50'} flex items-center justify-center`}>
                    <LightboxIcon className="h-24 w-24 text-white/60 motion-safe:animate-[icon-float_4s_ease-in-out_infinite]" />
                  </div>
                );
              })()}
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground">{lightboxItem.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{lightboxItem.desc}</p>
              </div>
              <div className="absolute top-1/2 left-2 -translate-y-1/2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-background/80"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(Math.max(0, (lightboxIndex ?? 0) - 1));
                  }}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
              </div>
              <div className="absolute top-1/2 right-2 -translate-y-1/2">
                <Button
                  size="icon"
                  variant="ghost"
                  className="bg-background/80"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(Math.min(filtered.length - 1, (lightboxIndex ?? 0) + 1));
                  }}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
