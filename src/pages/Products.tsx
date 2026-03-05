import { useState, useMemo } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { RequestQuoteModal } from '@/components/RequestQuoteModal';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, X } from 'lucide-react';

const categories = [
  'All', 'Export Bags', 'Commercial Machines', 'Domestic Machines', 'Grinders',
  'Lab Tools', 'Roasters', 'Packaging Equipment', 'Espresso Machines',
  'Pour-over Kits', 'Scales', 'Barista Tools', 'Storage', 'Cleaning Kits'
];

const products = [
  { title: 'Jumbo Coffee Export Bags', category: 'Export Bags', desc: 'Heavy-duty woven polypropylene bags, 500–2,000 kg capacity, moisture-resistant liners.', features: ['Reusable', 'Moisture-resistant', 'Agriculture-grade'], price: 'UGX 50,000+' },
  { title: 'Jute Export Sacks', category: 'Export Bags', desc: 'Traditional jute/burlap bags with inner liners for coffee bean export.', features: ['Eco-friendly', 'Breathable', 'GrainPro compatible'], price: 'UGX 25,000+' },
  { title: 'Biodegradable Export Bags', category: 'Export Bags', desc: 'Sustainable eco-friendly alternative to traditional jute bags.', features: ['Compostable', 'UV-resistant', 'Food-safe'], price: 'UGX 35,000+' },
  { title: 'Commercial Espresso System', category: 'Commercial Machines', desc: 'High-volume dual-boiler espresso system for cafes and restaurants.', features: ['Programmable', 'Steam wand', 'Auto-clean'], price: 'UGX 15,000,000+' },
  { title: 'Industrial Brew Station', category: 'Commercial Machines', desc: 'Large capacity drip brewing system for offices and hotels.', features: ['40L capacity', 'Timer', 'Keep-warm'], price: 'UGX 8,000,000+' },
  { title: 'Home Espresso Maker', category: 'Domestic Machines', desc: 'Compact home espresso machine with built-in grinder.', features: ['15-bar pump', 'Milk frother', 'Timer'], price: 'UGX 2,500,000+' },
  { title: 'Drip Coffee Maker', category: 'Domestic Machines', desc: 'Programmable drip brewer with thermal carafe for fresh coffee at home.', features: ['12-cup', 'Thermal carafe', 'Auto-off'], price: 'UGX 500,000+' },
  { title: 'Electric Burr Grinder', category: 'Grinders', desc: 'Precision electric grinder with 40 coarseness settings.', features: ['Conical burr', 'Low noise', 'Anti-static'], price: 'UGX 1,200,000+' },
  { title: 'Manual Hand Grinder', category: 'Grinders', desc: 'Portable hand grinder with ceramic burrs for on-the-go grinding.', features: ['Ceramic burrs', 'Adjustable', 'Travel-ready'], price: 'UGX 350,000+' },
  { title: 'Moisture Meter', category: 'Lab Tools', desc: 'Digital moisture analyzer for green coffee bean quality testing.', features: ['±0.1% accuracy', 'LCD display', 'Portable'], price: 'UGX 3,000,000+' },
  { title: 'Refractometer', category: 'Lab Tools', desc: 'Optical refractometer for measuring coffee extraction and TDS levels.', features: ['Digital', 'Auto-temp', 'USB data'], price: 'UGX 2,500,000+' },
  { title: 'Cupping Set', category: 'Lab Tools', desc: 'Professional cupping set with bowls, spoons, and scoring sheets.', features: ['SCA standard', '12 cups', 'Carry case'], price: 'UGX 800,000+' },
  { title: 'Small-Batch Roaster', category: 'Roasters', desc: 'Artisan sample roaster for small batches, ideal for quality control.', features: ['500g capacity', 'Digital temp', 'Smoke filter'], price: 'UGX 5,000,000+' },
  { title: 'Industrial Drum Roaster', category: 'Roasters', desc: 'Large-scale drum roaster with advanced profiling for commercial use.', features: ['60kg capacity', 'PLC control', 'Afterburner'], price: 'UGX 80,000,000+' },
  { title: 'Vacuum Sealer', category: 'Packaging Equipment', desc: 'Commercial vacuum packing machine for airtight coffee storage.', features: ['Double seal', 'Adjustable vacuum', 'Stainless'], price: 'UGX 4,000,000+' },
  { title: 'Label Printer', category: 'Packaging Equipment', desc: 'Thermal label printer for product labels and barcodes.', features: ['300 DPI', 'USB/Wi-Fi', 'Auto-cutter'], price: 'UGX 1,500,000+' },
  { title: 'Double Group Espresso', category: 'Espresso Machines', desc: 'Professional double group head espresso machine for high-traffic cafes.', features: ['PID control', 'Volumetric', 'Pre-infusion'], price: 'UGX 25,000,000+' },
  { title: 'Pour-over Stand Kit', category: 'Pour-over Kits', desc: 'Complete pour-over station with wooden stand, V60 cone, and filters.', features: ['Acacia wood', 'Glass carafe', '100 filters'], price: 'UGX 450,000+' },
  { title: 'Precision Digital Scale', category: 'Scales', desc: 'Coffee scale with 0.1g precision and built-in timer.', features: ['0.1g accuracy', 'Timer', 'Rechargeable'], price: 'UGX 250,000+' },
  { title: 'Barista Tool Kit', category: 'Barista Tools', desc: 'Complete set with tamper, knock box, thermometer, pitcher, and timer.', features: ['58mm tamper', 'Stainless', '6-piece'], price: 'UGX 600,000+' },
  { title: 'Airtight Storage Canister', category: 'Storage', desc: 'Vacuum-sealed stainless canister with CO2 release valve.', features: ['1.2L capacity', 'Date tracker', 'BPA-free'], price: 'UGX 150,000+' },
  { title: 'Machine Cleaning Kit', category: 'Cleaning Kits', desc: 'Complete cleaning set with brushes, descaler, and backflush tablets.', features: ['Group brush', 'Descaler', '90 tablets'], price: 'UGX 200,000+' },
  { title: 'Pallet Wraps & Seals', category: 'Export Bags', desc: 'Industrial pallet wrap and seal tape for secure coffee shipments.', features: ['Heavy-duty', 'UV-resistant', 'Tamper-evident'], price: 'UGX 80,000+' },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState('');
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const heroAnim = useScrollAnimation();

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const openQuote = (name: string) => {
    setQuoteProduct(name);
    setQuoteOpen(true);
  };

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary/5 to-muted/50">
        <div ref={heroAnim.ref} className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Our Products
          </h1>
          <p className={`text-muted-foreground max-w-2xl mx-auto ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Browse our complete range of coffee equipment — from export bags to commercial roasters.
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="sticky top-20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search products..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Button variant="outline" size="icon" className="lg:hidden" onClick={() => setShowMobileFilter(!showMobileFilter)}>
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
                <div className={`space-y-1 ${showMobileFilter ? 'block' : 'hidden lg:block'}`}>
                  <h3 className="font-heading text-sm font-semibold text-foreground mb-2">Categories</h3>
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setShowMobileFilter(false); }}
                      className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
                        activeCategory === cat ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              {search && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm text-muted-foreground">Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
                  <button onClick={() => setSearch('')} className="text-xs text-accent hover:underline flex items-center gap-1">
                    <X className="h-3 w-3" /> Clear
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <Card key={product.title} className="group hover-coffee border-border/50 overflow-hidden">
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3 text-xs bg-secondary/20 text-secondary">
                        {product.category}
                      </Badge>
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{product.desc}</p>
                      <ul className="space-y-1 mb-4">
                        {product.features.map((f) => (
                          <li key={f} className="text-xs text-muted-foreground flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-accent" /> {f}
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-foreground">{product.price}</span>
                        <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/80" onClick={() => openQuote(product.title)}>
                          Request Quote
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              {filtered.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  <p className="text-lg">No products found.</p>
                  <p className="text-sm">Try a different search term or category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <RequestQuoteModal open={quoteOpen} onOpenChange={setQuoteOpen} productName={quoteProduct} />
    </>
  );
}
