import { Link } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Wrench, Settings, Package, Globe, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Settings, title: 'Installation Services', id: 'installation',
    desc: 'Professional setup and installation of commercial and domestic coffee machines in the Kampala area.',
    details: ['On-site installation by certified technicians', 'Equipment calibration and testing', 'Staff training on machine operation', 'Post-installation support and warranty'],
  },
  {
    icon: Wrench, title: 'Repair & Maintenance', id: 'repair',
    desc: 'Comprehensive repair and preventive maintenance services to keep your equipment running optimally.',
    details: ['On-site and workshop repairs', 'Genuine replacement parts', 'Preventive maintenance contracts', 'Emergency breakdown response'],
  },
  {
    icon: Package, title: 'Customization', id: 'customization',
    desc: 'Tailor equipment and packaging to your brand and operational requirements.',
    details: ['Custom-branded export bags', 'Machine modifications for specific needs', 'Bespoke packaging solutions', 'Volume-based pricing'],
  },
  {
    icon: Globe, title: 'Export Consulting', id: 'consulting',
    desc: 'Expert advice on packaging compliance and international export standards for coffee shipments.',
    details: ['International packaging regulations', 'Quality assurance protocols', 'Logistics and shipping guidance', 'ICO and SCA compliance support'],
  },
];

const testimonials = [
  { name: 'James K.', company: 'Kampala Coffee Exports', text: 'Ninkobyare provided excellent equipment and their installation team was professional and efficient.', rating: 5 },
  { name: 'Fatima A.', company: 'Mt. Elgon Roasters', text: 'The maintenance service keeps our roasters running perfectly. Highly recommended!', rating: 5 },
  { name: 'Peter O.', company: 'Uganda Coffee Alliance', text: 'Their export consulting helped us navigate international standards seamlessly.', rating: 4 },
];

export default function Services() {
  const heroAnim = useScrollAnimation();
  const servicesAnim = useScrollAnimation();
  const testimonialsAnim = useScrollAnimation();

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary/5 to-muted/50">
        <div ref={heroAnim.ref} className="container mx-auto px-4 text-center">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>Our Services</h1>
          <p className={`text-muted-foreground max-w-xl mx-auto ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Beyond equipment — we offer end-to-end support for your coffee business.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div ref={servicesAnim.ref} className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {services.map((service, i) => (
              <AccordionItem
                key={service.id}
                value={service.id}
                className={`border rounded-lg px-4 hover-coffee ${servicesAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.15 * i}s` }}
              >
                <AccordionTrigger className="py-4 hover:no-underline">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <service.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-heading text-lg font-semibold">{service.title}</h3>
                      <p className="text-sm text-muted-foreground">{service.desc}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pl-14">
                  <ul className="space-y-2">
                    {service.details.map((d) => (
                      <li key={d} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" /> {d}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-muted/50">
        <div ref={testimonialsAnim.ref} className="container mx-auto px-4 lg:px-8">
          <h2 className={`font-heading text-3xl font-bold text-center text-foreground mb-10 ${testimonialsAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <Card key={t.name} className={`hover-coffee ${testimonialsAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${0.15 * i}s` }}>
                <CardContent className="p-6">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`h-4 w-4 ${si < t.rating ? 'fill-accent text-accent' : 'text-border'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic mb-4">"{t.text}"</p>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.company}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/80 hover-coffee">
              <Link to="/contact">Get In Touch <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
