# MASTER PROMPT — Andrew Harvey Groundworks Premium Website Redesign

## Project Overview

Build a premium, modern, visually impressive, fully responsive website redesign for:

- **Reference Website:** https://www.andrewharveygroundworks.co.uk/
- **Project Name:** Andrew Harvey Groundworks
- **Technology Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, Lucide React, React Hook Form, and Zod.

Your objective is to create a significantly more modern, professional, and conversion-focused version of the existing website while preserving the company's original brand identity, business information, images, services, and content.

This is a website redesign concept for client presentation. Do not modify the original live website.

---

## 1. Reference Website Research

Before writing code:

1. Thoroughly inspect the entire reference website.
2. Visit all accessible pages and navigation links.
3. Collect original website content, including:
   - Company name and history
   - About section
   - Services descriptions
   - Groundworks information
   - Civil engineering information
   - Landscaping information
   - Plant hire information
   - Contact details
   - Phone numbers and email addresses
   - Address and service locations
   - Existing testimonials
   - Existing project information
4. Identify all original images and their corresponding sections.
5. Reuse actual images from the original website wherever technically accessible.
6. Preserve the original meaning and factual accuracy of all content.
7. Do not invent testimonials, certifications, project statistics, awards, or business claims.

### Image Requirements, and need same 
Use actual images from the reference website.

- Download or retrieve original images where technically accessible.
- Store images locally inside `public/images/`.
- Use descriptive filenames.
- Optimize images without significantly reducing visual quality.
- Prefer WebP or AVIF for optimized delivery.
- Maintain the correct aspect ratio.
- Use the correct images for their respective services and projects.

Do not replace real company photographs with unrelated stock photographs or AI-generated construction images.

If an original image cannot be retrieved, document it and use a clearly identifiable temporary placeholder until the real image is available. Do not silently substitute unrelated imagery.

---

## 2. Design Direction

Create a premium British construction and groundworks company website.

### Visual Identity

Use a refined visual system:

- Deep Forest Green: `#123B32`
- Dark Green: `#0B2924`
- Emerald Accent: `#16866B`
- Warm Off-White: `#F7F8F5`
- Light Grey: `#E9EDE9`
- Charcoal: `#202925`
- White: `#FFFFFF`

### Typography

Use a sophisticated typography combination:

- Headings: Manrope or DM Sans
- Body: Inter
- Strong heading hierarchy
- Large editorial headlines
- Comfortable line spacing
- Excellent readability

### Design Principles

- Premium and minimal
- Strong visual hierarchy
- Generous whitespace
- Large authentic project photography
- Elegant rounded corners
- Sophisticated layouts
- Consistent spacing
- Subtle shadows
- Refined hover effects
- Smooth transitions
- Professional British business aesthetic

Avoid:

- Generic AI-generated website appearance
- Excessive gradients
- Too many cards
- Excessive rounded corners
- Unnecessary animations
- Overloaded layouts
- Cheap-looking UI components

---

## 3. Website Structure

Create the following pages.

### A. Homepage

Build an impressive homepage with:

1. Premium announcement/contact bar
2. Modern responsive navigation
3. Large cinematic hero section
4. Original company headline and introduction
5. Primary CTA: Request a Quote
6. Secondary CTA: Explore Our Services
7. Company introduction
8. Experience and company history section
9. Services overview
10. Featured project showcase
11. Why Choose Andrew Harvey section
12. Company credentials and trust information
13. Real testimonials, if available
14. Service coverage section
15. Strong final CTA
16. Comprehensive footer

#### Hero Section

Create a visually impressive hero using an authentic image from the reference website.

Design requirements:

- Large full-width background photography
- Dark, subtle image overlay
- Large white headline
- Short original business description
- Two clear CTA buttons
- Elegant layout and typography

Keep the headline and copy faithful to the original company's actual services and identity.

### B. About Us

Include:

- Company introduction
- Original company history
- Family-run business identity, if confirmed
- Company experience
- Team information
- Company photographs
- Reasons customers choose the company

### C. Services

Create a professional services landing page.

Include the actual services offered by the company.

Each service should have:

- Original title
- Original description
- Relevant company photograph
- Benefits and details
- Related projects, if available
- Enquiry CTA

Create individual service pages for:

- Groundworks
- Civil Engineering
- Landscaping
- Plant Hire

Only include services confirmed by the original website. Adjust the page list if the actual site uses different service names or groupings.

### D. Projects / Our Work

Build an attractive project portfolio.

Features:

- Responsive image gallery
- Category filtering, if categories are supported by the available content
- Large project photography
- Project descriptions
- Project detail pages where sufficient information exists
- Smooth image transitions

Use actual company projects and descriptions.

### E. Contact / Request a Quote

Create a premium enquiry experience.

Include:

- Contact information
- Telephone links
- Email links
- Address
- Contact form
- Project type selection
- Customer name
- Email
- Phone number
- Project location/postcode
- Project description

Use React Hook Form and Zod for validation.

Make the form accessible and user-friendly.

If no backend or email integration is configured, provide a clearly documented integration point. Do not display fake submission success.

---

## 4. Advanced UI/UX Features

### Navigation

- Sticky navigation
- Responsive mobile menu
- Active navigation states
- Smooth scrolling
- Clear CTA button

### Interactions

- Subtle Framer Motion animations
- Scroll-triggered reveal effects
- Image hover transitions
- Smooth page transitions where appropriate
- Button hover interactions
- Accessible accordions where useful

### Conversion Optimization

- Prominent Request a Quote CTA
- Click-to-call phone numbers
- Click-to-email links
- Mobile sticky contact CTA
- Clear service discovery
- Short and intuitive enquiry form

### Additional Features

- Breadcrumb navigation
- Back-to-top button
- Custom 404 page
- Loading states
- Form validation messages
- SEO metadata
- Open Graph metadata
- XML sitemap
- `robots.txt`
- LocalBusiness structured data using verified business information

---

## 5. Responsive Design

The entire website must work perfectly on:

- Desktop: 1440px and above
- Laptop: 1024px–1366px
- Tablet: 768px–1023px
- Mobile: 320px–767px

Mobile requirements:

- Excellent navigation
- Proper image cropping
- Readable headings
- No horizontal overflow
- Touch-friendly buttons
- Optimized spacing
- Easy access to phone and enquiry buttons

Do not simply shrink the desktop layout. Design the mobile experience intentionally.

---

## 6. Performance & Code Quality

Requirements:

- Use Next.js App Router.
- Use Server Components by default.
- Use Client Components only when needed.
- Use `next/image` for image optimization.
- Use `next/font` where appropriate.
- Lazy-load below-the-fold imagery.
- Avoid unnecessary dependencies.
- Avoid unnecessary JavaScript.
- Avoid layout shifts.
- Implement accessible semantic HTML.
- Follow TypeScript best practices.
- Use reusable components.
- Maintain consistent design tokens.
- Ensure clean console output.

Performance targets:

- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

These are targets to verify after implementation, not assumed results.

---

## 7. Component Architecture

Use a clean, maintainable structure. Adjust it when necessary while maintaining separation of concerns.

```text
andrew-harvey-redesign/
├── app/
│   ├── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── groundworks/
│   │   └── page.tsx
│   ├── civil-engineering/
│   │   └── page.tsx
│   ├── landscaping/
│   │   └── page.tsx
│   ├── plant-hire/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNavigation.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Introduction.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Testimonials.tsx
│   │   └── FinalCTA.tsx
│   ├── services/
│   │   ├── ServiceCard.tsx
│   │   └── ServiceHero.tsx
│   ├── projects/
│   │   ├── ProjectGallery.tsx
│   │   └── ProjectCard.tsx
│   ├── forms/
│   │   └── QuoteForm.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Container.tsx
│       └── SectionHeading.tsx
├── lib/
│   ├── constants.ts
│   └── utils.ts
├── types/
└── public/
    └── images/
```

---

## 8. Development Workflow

Follow these phases in order.

### Phase 1 — Research

- Inspect the complete reference website.
- Collect original content and images.
- Identify all pages and services.
- Document missing assets.
- Record verified contact details.

### Phase 2 — Design

- Establish design tokens.
- Create typography system.
- Design navigation and homepage.
- Establish consistent component patterns.

### Phase 3 — Development

- Set up Next.js and TypeScript.
- Build shared components.
- Implement all pages.
- Integrate original content and imagery.
- Implement interactions and responsive layouts.

### Phase 4 — Quality Assurance

- Test every page.
- Test navigation.
- Test mobile responsiveness.
- Test forms and validation.
- Check broken images and links.
- Fix console errors.
- Check accessibility.
- Run production build.

### Phase 5 — Final Optimization

- Optimize images.
- Improve loading performance.
- Verify SEO metadata.
- Run Lighthouse audits.
- Fix identified issues.

---

## 9. Important Execution Rules

1. Do not stop after creating the homepage.
2. Build the complete website.
3. Do not use generic placeholder text when original content is available.
4. Do not fabricate business information.
5. Do not use unrelated stock images.
6. Maintain consistent branding across all pages.
7. Do not leave navigation links broken.
8. Do not leave unfinished sections.
9. Make all buttons perform their intended actions.
10. Ensure the final result looks like a professionally designed custom website, not a generic template.
11. Preserve the original company's identity and factual content.
12. Keep the project easy to maintain and extend.

If a feature requires unavailable backend credentials or external services, implement the frontend and document the required integration instead of pretending it works.

---

## 10. Final Objective

The final result should make the business owner feel:

> "This looks like a much more professional version of our company website."

The redesigned website must:

- Preserve the company's identity.
- Present its services more professionally.
- Showcase real projects effectively.
- Improve customer trust.
- Make enquiries easier.
- Deliver an excellent mobile experience.
- Feel modern, premium, and trustworthy.

Start by researching the reference website, then implement the complete redesign.

Do not merely explain the plan. Execute the project directly in the workspace, run the application, test it, and fix issues until the complete website is ready for client presentation.
