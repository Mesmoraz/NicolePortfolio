# Nicole's Actor Portfolio

A professional portfolio website built with Next.js 15, designed specifically for actors seeking representation and casting opportunities.

## ✨ Features

- **Agent-First Design**: Clean, professional layout optimized for agents and casting directors
- **Fast Performance**: Built with Next.js 15 for optimal loading speeds
- **Mobile Responsive**: Looks great on all devices
- **SEO Optimized**: Proper metadata for search engine visibility
- **Content Management**: Easy-to-edit YAML and Markdown files
- **Accessibility**: WCAG compliant with keyboard navigation
- **Print-Friendly**: Resume exports cleanly to PDF

## 🎯 Brand Identity

**Aesthetic**: Vibrant, charismatic, reliable; artistic and welcoming; serious and professional
**Brand Words**: Charisma, Reliable

**Color Palette** (sourced from `palette.txt`):

| Semantic Token | Palette Name | Hex | Usage |
|---|---|---|---|
| `dark-umber` | Yale Blue | `#093C51` | Primary text, headings, footer background |
| `persimmon` | Blazing Flame | `#FC440F` | CTAs, accent links, focus rings |
| `oxide` | Teal Mid | `#1a5e79` | Secondary text, subsection titles |
| `brick` | Deep Flame | `#C83A0C` | Hover states |
| `sand` | Lavender Grey | `#9999C3` | Taglines, decorative accents |
| `mustard` | Mustard | `#FFD966` | Skill chips, highlight accents |
| `plum` | Plum | `#E396DF` | Representation card, soft decorative use |

Colors are defined in `design/tokens.css` as CSS variables and exposed to Tailwind via `tailwind.config.js`.

## 📁 Project Structure

```
├── app/                    # Next.js 15 app router
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Homepage with hero
│   ├── bio/page.tsx       # Bio page
│   ├── contact/page.tsx   # Contact page
│   └── resume/page.tsx    # Resume page (TODO)
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Chip.tsx
│   │   ├── Grid.tsx
│   │   └── Section.tsx
│   ├── content/           # Page-specific components
│   │   ├── HeadshotHero.tsx
│   │   ├── ActingTiles.tsx
│   │   ├── BioContent.tsx
│   │   └── ContactForm.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── content/               # Content files (EDIT THESE)
│   ├── bio.md            # Biography content
│   ├── resume.yaml       # Credits and training
│   └── testimonials.yaml # Reviews and press
├── design/
│   ├── tokens.css        # Design system variables
│   ├── typography.css    # Typography styles
│   └── *.json           # Content validation schemas
├── public/
│   ├── headshots/        # Professional photos
│   └── favicon.svg
├── scripts/
│   └── validate-resume.ts # Content validation
└── e2e/                  # End-to-end tests
    └── smoke.spec.ts
```

## 🔄 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Development Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Check for code issues
npm run format       # Format code with Prettier
npm run typecheck    # TypeScript type checking
npm run test:e2e     # Run end-to-end tests
npm run validate:resume # Validate content files
```

## ✏️ Editing Your Content

### 1. Update Biography (`content/bio.md`)
Edit the Markdown file to update your bio. The file contains:
- Short bio (75-100 words) for quick reference
- Long bio (300-400 words) for the Bio page
- Pull quotes (use `>` for blockquotes)

**Example:**
```markdown
## Short Bio
Nicole is a New York–based actor and dancer—charismatic, reliable, and ready to work.

> "I believe theatre should challenge, comfort, and surprise audiences in equal measure."
```

### 2. Update Resume (`content/resume.yaml`)
This YAML file contains all your credits and information:

```yaml
personal:
  name: "Your Name"
  location: "New York, NY"
  union_status: "SAG-AFTRA" # or "Non-Union"
  contact_email: "your.email@example.com"

credits:
  theatre:
    - production: "Show Name"
      role: "Character Name"
      company_or_venue: "Theatre Name"
      director: "Director Name"
      year: 2024
      notes: "Any special notes"
```

### 3. Add Testimonials (`content/testimonials.yaml`)
Optional file for reviews and press coverage:

```yaml
testimonials:
  - quote: "Quote from director or review"
    source: "Director Name"
    role_or_title: "Title/Production"
    year: 2024

press:
  - headline: "Article Headline"
    publication: "Publication Name"
    date: "2024-01-15"
    excerpt: "Brief excerpt"
    link: "https://example.com/article"
```

### 4. Replace Headshots
1. Add your professional headshots to `public/headshots/`
2. Name your primary headshot `nicole-primary.jpg`
3. Update the image paths in `components/content/HeadshotHero.tsx`

**Recommended specs:**
- Format: JPG or WebP
- Aspect ratio: 3:4 (portrait)
- Resolution: At least 800x1067px
- File size: Under 500KB

### 5. Update Contact Information
Edit these files to update your contact details:
- `content/resume.yaml` - Update `representation.contact_email`
- `components/content/ContactForm.tsx` - Update the `email` variable

## 🚀 Deployment

### Deploy to GitHub Pages (for client testing)
1. **Push to GitHub repository** named `NicolePortfolio`
2. **Enable GitHub Pages** in repository settings
3. **Select "GitHub Actions"** as source
4. **Site deploys automatically** to `https://yourusername.github.io/NicolePortfolio/`

See [GITHUB_PAGES_SETUP.md](./GITHUB_PAGES_SETUP.md) for detailed instructions.

### Deploy to Vercel (Recommended for production)
1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Manual Build
```bash
npm run build
npm run start
```

## 🧪 Testing

### Content Validation
```bash
npm run validate:resume
```
Checks your YAML files for required fields and proper formatting.

### End-to-End Tests
```bash
npm run test:e2e
```
Runs browser tests to ensure all pages work correctly.

### Performance Testing
- Target Lighthouse scores: Performance ≥90, Accessibility ≥95
- Test on mobile and desktop
- Verify fast loading times

## 📋 TODO Checklist for Nicole

### Content Updates
- [ ] Replace placeholder bio with your actual content
- [ ] Update all credits in `resume.yaml` with real productions
- [ ] Add your actual headshots to `public/headshots/`
- [ ] Update contact email in all relevant files
- [ ] Add testimonials and press coverage (if available)
- [ ] Review and customize the "Quick Facts" sidebar

### Technical Updates
- [ ] Update `package.json` name and metadata
- [ ] Test the site on mobile devices
- [ ] Run accessibility tests
- [ ] Set up Google Analytics (if desired)
- [ ] Configure domain and SSL certificate

### Optional Enhancements
- [ ] Add actual demo reel video
- [ ] Implement resume PDF download
- [ ] Add more headshot variations
- [ ] Set up contact form analytics
- [ ] Add social media links (if desired)

## 🆘 Troubleshooting

### Common Issues

**TypeScript Errors**: Some TypeScript configuration errors are expected during initial setup. Run `npm install` to resolve missing dependencies.

**Images Not Loading**: Ensure headshot images are in `public/headshots/` and update file paths in components.

**Content Not Updating**: Check YAML syntax with `npm run validate:resume` and restart the dev server.

**Performance Issues**: Optimize images and check Network tab in browser dev tools.

## 🤝 Support

For technical issues:
1. Check the console for error messages
2. Validate your content files
3. Restart the development server
4. Check that all dependencies are installed

Remember: This is your professional presence online. Keep content updated and test regularly!

---

Built with ❤️ for professional actors seeking meaningful representation.
Portfolio for Musical Theatre Actress
