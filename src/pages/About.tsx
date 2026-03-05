import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Lightbulb, Star } from 'lucide-react';

const team = [
  { name: 'David Mukasa', role: 'CEO & Founder', bio: 'Over 15 years in international coffee trade and equipment distribution across East Africa.' },
  { name: 'Grace Nalwanga', role: 'Sales Manager', bio: 'Expert in B2B relationships with coffee exporters and processing facilities.' },
  { name: 'Joseph Ssemakula', role: 'Technical Director', bio: 'Certified technician specializing in commercial coffee machine installation and maintenance.' },
  { name: 'Sarah Namubiru', role: 'Operations Manager', bio: 'Logistics specialist ensuring efficient delivery and supply chain management.' },
];

const timeline = [
  { year: '2020', title: 'Company Founded', desc: 'Ninkobyare established in Kampala to serve Uganda\'s growing coffee industry.' },
  { year: '2022', title: 'First Major Import', desc: 'Secured partnerships with international equipment manufacturers for bulk imports.' },
  { year: '2023', title: 'Service Expansion', desc: 'Launched installation, repair, and maintenance services for commercial clients.' },
  { year: '2024', title: 'Regional Growth', desc: 'Extended distribution network across East Africa with 500+ satisfied clients.' },
];

const values = [
  { icon: Star, title: 'Quality', desc: 'We source only the best equipment from trusted manufacturers worldwide.' },
  { icon: Users, title: 'Reliability', desc: 'Our clients count on us for consistent service and timely deliveries.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We stay ahead of industry trends to bring the latest technology to Uganda.' },
];

export default function About() {
  const heroAnim = useScrollAnimation();
  const historyAnim = useScrollAnimation();
  const teamAnim = useScrollAnimation();
  const timelineAnim = useScrollAnimation();
  const valuesAnim = useScrollAnimation();

  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-muted/50">
        <div ref={heroAnim.ref} className="container mx-auto px-4 lg:px-8 text-center">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            About Ninkobyare
          </h1>
          <p className={`text-muted-foreground max-w-2xl mx-auto ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            Empowering Uganda's coffee sector with premium equipment since 2020.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-16 bg-background">
        <div ref={historyAnim.ref} className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <div className={`${historyAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2020 in Kampala, Uganda, Ninkobyare Company Limited was established to support the thriving Ugandan coffee industry by importing and distributing premium equipment for exporters, roasters, and enthusiasts.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our team of dedicated professionals brings years of experience in international trade and coffee processing. From our base on Dewinton Road in Kampala's Central Division, we serve clients across Uganda and the wider East African region.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-muted/50">
        <div ref={valuesAnim.ref} className="container mx-auto px-4 lg:px-8">
          <div className={`text-center mb-12 ${valuesAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              To provide top-tier coffee equipment and services that empower businesses in Uganda's coffee sector.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <Card key={v.title} className={`text-center hover-coffee ${valuesAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${0.15 * i}s` }}>
                <CardContent className="p-6">
                  <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                    <v.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-background">
        <div ref={timelineAnim.ref} className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <h2 className={`font-heading text-3xl font-bold text-center text-foreground mb-12 ${timelineAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Our Journey
          </h2>
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-border" />
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex items-start mb-10 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} ${timelineAnim.isVisible ? (i % 2 === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right') : 'opacity-0'}`}
                style={{ animationDelay: `${0.2 * i}s` }}
              >
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-background z-10" />
                <div className={`ml-12 sm:ml-0 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'}`}>
                  <span className="text-sm font-bold text-accent">{item.year}</span>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-muted/50">
        <div ref={teamAnim.ref} className="container mx-auto px-4 lg:px-8">
          <h2 className={`font-heading text-3xl font-bold text-center text-foreground mb-12 ${teamAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`group [perspective:1000px] ${teamAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${0.15 * i}s` }}
              >
                <div className="relative h-72 transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front */}
                  <div className="absolute inset-0 [backface-visibility:hidden] rounded-lg bg-card border border-border flex flex-col items-center justify-center p-6">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-4 text-3xl">
                      <Target className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="text-sm text-accent">{member.role}</p>
                  </div>
                  {/* Back */}
                  <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-lg bg-primary text-primary-foreground flex flex-col items-center justify-center p-6">
                    <h3 className="font-heading text-lg font-semibold mb-2">{member.name}</h3>
                    <p className="text-sm text-primary-foreground/70 text-center">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
