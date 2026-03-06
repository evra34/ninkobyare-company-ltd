import { useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import type { LucideIcon } from 'lucide-react';
import { Calendar, ArrowRight, Newspaper, Wrench, TrendingUp, BookOpenCheck } from 'lucide-react';

const articles = [
  {
    title: 'Guide to Choosing Coffee Export Bags',
    excerpt: 'Learn the key factors - material, capacity, and moisture resistance - when selecting export bags for green coffee beans.',
    category: 'Equipment Guide', date: 'Feb 15, 2026',
    tags: ['Export', 'Packaging', 'Guide'],
  },
  {
    title: 'Maintenance Tips for Coffee Roasters',
    excerpt: 'Extend the life of your roasting equipment with these essential cleaning, calibration, and inspection routines.',
    category: 'Maintenance', date: 'Jan 28, 2026',
    tags: ['Roasters', 'Maintenance', 'Tips'],
  },
  {
    title: 'Uganda Coffee Export Trends 2026',
    excerpt: 'An overview of Uganda\'s coffee export landscape, emerging markets, and how equipment choices impact competitiveness.',
    category: 'Industry', date: 'Jan 10, 2026',
    tags: ['Uganda', 'Export', 'Trends'],
  },
  {
    title: 'Espresso Machine Buying Guide for Cafes',
    excerpt: 'Single vs. double group heads, boiler types, and features to consider when equipping your cafe.',
    category: 'Equipment Guide', date: 'Dec 20, 2025',
    tags: ['Espresso', 'Cafe', 'Guide'],
  },
  {
    title: 'The Science of Coffee Cupping',
    excerpt: 'How professional cupping works, the tools you need, and how to score coffee quality using SCA protocols.',
    category: 'Education', date: 'Dec 5, 2025',
    tags: ['Cupping', 'Quality', 'Lab Tools'],
  },
];

const blogCategories = ['All', 'Equipment Guide', 'Maintenance', 'Industry', 'Education'];

const categoryIcons: Record<string, LucideIcon> = {
  'Equipment Guide': Newspaper,
  Maintenance: Wrench,
  Industry: TrendingUp,
  Education: BookOpenCheck,
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const heroAnim = useScrollAnimation();
  const gridAnim = useScrollAnimation();

  const filtered = activeCategory === 'All' ? articles : articles.filter((a) => a.category === activeCategory);

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary/5 to-muted/50">
        <div ref={heroAnim.ref} className="container mx-auto px-4 text-center">
          <h1 className={`font-heading text-4xl sm:text-5xl font-bold text-foreground mb-4 ${heroAnim.isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>Blog & Resources</h1>
          <p className={`text-muted-foreground max-w-xl mx-auto ${heroAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Insights, guides, and industry news for coffee professionals.
          </p>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-8">
                {blogCategories.map((cat) => (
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
              <div ref={gridAnim.ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((article, i) => {
                  const ArticleIcon = categoryIcons[article.category] || Newspaper;

                  return (
                    <Card key={article.title} className={`group hover-coffee border-border/50 ${gridAnim.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${0.1 * i}s` }}>
                      <CardContent className="p-0">
                        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <ArticleIcon className="h-14 w-14 text-primary/45 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-1 motion-safe:animate-[icon-float_4s_ease-in-out_infinite]" />
                        </div>
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="secondary" className="text-xs bg-secondary/20 text-secondary">{article.category}</Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" />{article.date}</span>
                          </div>
                          <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">{article.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">{article.excerpt}</p>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {article.tags.map((t) => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}
                          </div>
                          <Button variant="ghost" size="sm" className="text-accent hover:text-accent/80 p-0 h-auto">
                            Read More <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            <aside className="lg:w-72 shrink-0 space-y-6">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading text-lg font-semibold mb-3">Recent Posts</h3>
                  <ul className="space-y-3">
                    {articles.slice(0, 3).map((a) => (
                      <li key={a.title}>
                        <p className="text-sm font-medium text-foreground hover:text-accent cursor-pointer transition-colors">{a.title}</p>
                        <p className="text-xs text-muted-foreground">{a.date}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-heading text-lg font-semibold mb-3">Newsletter</h3>
                  <p className="text-sm text-muted-foreground mb-3">Get the latest articles and industry insights.</p>
                  <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
                    <Input type="email" placeholder="your@email.com" />
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/80">Subscribe</Button>
                  </form>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
