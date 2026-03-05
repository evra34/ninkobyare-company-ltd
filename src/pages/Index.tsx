import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation, useParallax } from '@/hooks/useScrollAnimation';
import { RequestQuoteModal } from '@/components/RequestQuoteModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Shield, Truck, Headphones, Award, Phone, ArrowRight } from 'lucide-react';

const featuredProducts = [
  { title: 'Coffee Export Bags', desc: 'Durable jute & burlap bags with moisture-resistant liners for international shipping.', img: '☕' },
  { title: 'Commercial Machines', desc: 'High-volume espresso and brewing systems for cafes and restaurants.', img: '🏭' },
  { title: 'Coffee Roasters', desc: 'Small-batch and industrial roasting machines with precision temperature control.', img: '🔥' },
  { title: 'Lab Coffee Tools', desc: 'Moisture meters, refractometers, and cupping sets for quality testing.', img: '🔬' },
  { title: 'Packaging Equipment', desc: 'Sealers, labelers, and vacuum packers for professional export preparation.', img: '📦' },
  { title: 'Coffee Grinders', desc: 'Electric and manual burr grinders with adjustable coarseness settings.', img: '⚙️' },
];

const whyChooseUs = [
  { icon: Shield, title: 'Quality Assurance', desc: 'Every product meets international standards for performance and durability.' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Efficient logistics across Uganda and East Africa with reliable timelines.' },
  { icon: Headphones, title: 'Expert Support', desc: 'Dedicated team with years of coffee industry experience at your service.' },
  { icon: Award, title: 'Trusted Brand', desc: 'Partnering with Uganda\'s leading coffee exporters and roasters since 2020.' },
];

export default function Index() {
  const parallaxRef = useParallax();
  const heroAnim = useScrollAnimation({ threshold: 0.05 });
  const featuredAnim = useScrollAnimation();
  const whyAnim = useScrollAnimation();
  const contactAnim = useScrollAnimation();
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section
        ref={parallaxRef}
        className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-coffee-dark overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, hsl(var(--accent)) 1px, transparent 1px), radial-gradient(circle at 80% 50%, hsl(var(--coffee-green)) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
        <div ref={heroAnim.ref} className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h1 className={`font-heading text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Ninkobyare Company Limited
          </h1>
          <p className={`text-lg sm:text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-4 ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            Your Coffee Equipment Experts
          </p>
          <p className={`text-sm sm:text-base text-primary-foreground/60 max-w-2xl mx-auto mb-8 leading-relaxed ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            We specialize in Domestic and Commercial Coffee Machines, Coffee Export Packaging Bags, Coffee Laboratory Tools, Roasters, and other Coffee Related Equipment in Kampala, Uganda.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/80 hover-coffee text-base">
              <Link to="/products">Explore Our Products <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" onClick={() => setQuoteOpen(true)}>
              Request a Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div ref={featuredAnim.ref} className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4 ${featuredAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              Featured Products
            </h2>
            <p className={`text-muted-foreground max-w-xl mx-auto ${featuredAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Premium coffee equipment for exporters, roasters, and enthusiasts across Uganda and beyond.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <Card
                key={product.title}
                className={`group hover-coffee cursor-pointer border-border/50 overflow-hidden ${featuredAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                <CardContent className="p-6">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {product.img}
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                    {product.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="hover-coffee">
              <Link to="/products">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/50">
        <div ref={whyAnim.ref} className="container mx-auto px-4 lg:px-8">
          <h2 className={`font-heading text-3xl sm:text-4xl font-bold text-center text-foreground mb-12 ${whyAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Why Choose Ninkobyare?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <Card
                key={item.title}
                className={`text-center hover-coffee border-border/50 ${whyAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.15 * i}s` }}
              >
                <CardContent className="p-6">
                  <div className="mx-auto w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <item.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="py-20 bg-background">
        <div ref={contactAnim.ref} className="container mx-auto px-4 lg:px-8">
          <div className={`max-w-2xl mx-auto text-center ${contactAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-muted-foreground mb-8">Have questions? Reach out and our team will respond promptly.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Your Name" required />
                <Input type="email" placeholder="Your Email" required />
              </div>
              <Textarea placeholder="Your Message..." rows={4} />
              <Button type="submit" size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/80 hover-coffee">
                Send Message
              </Button>
            </form>
            <div className="flex flex-wrap justify-center gap-4 mt-8 text-sm text-muted-foreground">
              <a href="tel:+256751451250" className="flex items-center gap-1 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" /> +256 751 451 250
              </a>
              <a href="tel:+256772451250" className="flex items-center gap-1 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" /> +256 772 451 250
              </a>
            </div>
          </div>
        </div>
      </section>

      <RequestQuoteModal open={quoteOpen} onOpenChange={setQuoteOpen} />
    </>
  );
}
