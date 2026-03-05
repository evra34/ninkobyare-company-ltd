import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Contact() {
  const heroAnim = useScrollAnimation();
  const mapAnim = useScrollAnimation();
  const cardsAnim = useScrollAnimation();
  const formAnim = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: 'Message Sent!', description: 'We will get back to you shortly.' });
  };

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary/5 to-muted/50">
        <div ref={heroAnim.ref} className="container mx-auto px-4 text-center">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>Contact Us</h1>
          <p className={`text-muted-foreground max-w-xl mx-auto ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Visit us in Kampala or send us a message — we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="bg-background">
        <div ref={mapAnim.ref} className={`${mapAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <iframe
            title="Ninkobyare Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.757!2d32.5825!3d0.3136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMTgnNDkuMCJOIDMywrAzNCc1Ny4wIkU!5e0!3m2!1sen!2sug!4v1700000000000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-background">
        <div ref={cardsAnim.ref} className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: MapPin, title: 'Address', content: 'Dewinton Road, Kampala Central Division, Civic Center, Uganda',
                anim: 'animate-slide-in-left',
              },
              {
                icon: Phone, title: 'Phone', anim: 'animate-slide-in-left',
                content: (
                  <div className="space-y-1">
                    <a href="tel:+256751451250" className="block hover:text-accent transition-colors">+256 751 451 250</a>
                    <a href="tel:+256772451250" className="block hover:text-accent transition-colors">+256 772 451 250</a>
                    <a href="tel:+256704205524" className="block hover:text-accent transition-colors">+256 704 205 524</a>
                  </div>
                ),
              },
              {
                icon: Clock, title: 'Working Hours', anim: 'animate-slide-in-right',
                content: (
                  <div>
                    <p>Mon–Fri: 09:00 – 17:00</p>
                    <p>Sat–Sun: Closed</p>
                  </div>
                ),
              },
              {
                icon: Mail, title: 'Social', anim: 'animate-slide-in-right',
                content: (
                  <a href="https://x.com/ninkobyare" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-accent transition-colors group">
                    <XIcon className="h-4 w-4 group-hover:animate-spin-360" /> @ninkobyare
                  </a>
                ),
              },
            ].map((card, i) => (
              <Card key={card.title} className={`hover-coffee ${cardsAnim.isVisible ? card.anim : 'opacity-0'}`} style={{ animationDelay: `${0.1 * i}s` }}>
                <CardContent className="p-6">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                    <card.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{card.title}</h3>
                  <div className="text-sm text-muted-foreground">{card.content}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <div ref={formAnim.ref} className={`max-w-2xl mx-auto ${formAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="font-heading text-3xl font-bold text-center text-foreground mb-8">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" required placeholder="your@email.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" placeholder="+256 ..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input id="subject" required placeholder="How can we help?" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea id="message" required placeholder="Your message..." rows={5} />
              </div>
              <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/80 hover-coffee">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
