

# Ninkobyare Company Limited - Implementation Plan

## Phase 1: Foundation & Design System
- Set up coffee-themed color palette (brown #6F4E37, green #228B22, beige #F5F5DC, dark brown #3C2A1E, orange #D2691E) in CSS variables
- Add Google Fonts (Playfair Display + Roboto)
- Create reusable animation utilities (fade-in, slide-in, stagger, parallax) with Intersection Observer hook
- Add hover effect classes (scale 1.05x + glow + color transition 0.3s) and reduced-motion support
- Create text logo component "Ninkobyare" with coffee bean icon

## Phase 2: Global Layout Components
- **Navbar**: Fixed top nav with links (Home, About, Products, Services, Gallery, Blog, Contact), shadow on scroll, hamburger menu with slide-out drawer on mobile
- **Footer**: Company info, phone links, hours, social icons (X/Twitter with 360° rotation), quick links, newsletter signup, scroll-to-top button
- **Breadcrumb navigation** component for subpages
- **"Request Quote" modal** component (reusable across pages)

## Phase 3: Home Page
- Full-width hero with parallax background, animated H1 + description, "Explore Our Products" CTA button
- Featured Products grid (6 cards with hover zoom/overlay)
- "Why Choose Us" section with 4 icon cards (staggered scroll animation)
- Mini contact teaser form + social links

## Phase 4: About Page
- Company history section (founded 2020, Kampala)
- Team section with 4 flip-card member bios (placeholder photos)
- Mission statement + values (Quality, Reliability, Innovation)
- Animated timeline (2020→2022→2024 milestones)

## Phase 5: Products Page
- Sidebar category filter (collapsible on mobile) + search bar
- Product grid with 20+ items across 13 categories (Export Bags, Commercial Machines, Domestic Machines, Grinders, Lab Tools, Roasters, Packaging Equipment, Espresso Machines, Pour-over Kits, Scales, Barista Tools, Storage, Cleaning Kits)
- Each card: image, title, description, features list, price placeholder, "Request Quote" button

## Phase 6: Gallery Page
- Masonry grid layout (4 cols desktop, 2 mobile) with category filter buttons
- Lightbox modal with navigation arrows and captions
- Sepia hover tint + staggered load animations

## Phase 7: Services Page
- Accordion sections: Installation, Repair & Maintenance, Customization, Export Consulting
- Testimonials section with star ratings
- CTA linking to Contact page

## Phase 8: Blog/Resources Page
- Card layout (2 cols desktop) with 5 placeholder articles on coffee topics
- Category/tag filtering
- Sidebar with recent posts + newsletter signup

## Phase 9: Contact Page
- Google Map embed (Dewinton Road, Kampala, zoom 15)
- Animated contact info cards (address, clickable phone links, working hours)
- Full contact form (Name, Email, Phone, Subject, Message) with Zod validation
- Social icons with hover effects

## Phase 10: Polish & SEO
- Add meta titles and descriptions per page
- Lazy load all images
- Cross-page routing and smooth scroll behavior
- Final responsive testing and accessibility review (ARIA labels, alt text, contrast)

