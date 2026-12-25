# Noor Ul Amin - Portfolio

A modern, interactive personal portfolio website built with Next.js 16, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- **Responsive Design** - Fully responsive across all devices
- **Dark/Light Mode** - Smooth theme switching with system preference detection
- **Animations** - Framer Motion powered animations throughout
- **Sections**:
  - Hero with typewriter effect
  - About with profile image
  - Skills grouped by category
  - Experience timeline grouped by company
  - Projects gallery with filters
  - Contact form with mailto integration
- **SEO Optimized** - Meta tags and structured data

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Icons**: React Icons
- **Theme**: next-themes

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/naborofk/my-portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
+-- app/
¦   +-- globals.css
¦   +-- layout.tsx
¦   +-- page.tsx
+-- components/
¦   +-- layout/
¦   ¦   +-- Navbar.tsx
¦   ¦   +-- Footer.tsx
¦   +-- providers/
¦   ¦   +-- ThemeProvider.tsx
¦   +-- sections/
¦   ¦   +-- Hero.tsx
¦   ¦   +-- About.tsx
¦   ¦   +-- Skills.tsx
¦   ¦   +-- Experience.tsx
¦   ¦   +-- Projects.tsx
¦   ¦   +-- Contact.tsx
¦   +-- ui/
¦       +-- Button.tsx
¦       +-- Card.tsx
¦       +-- SectionHeader.tsx
¦       +-- ThemeToggle.tsx
+-- data/
¦   +-- resume.ts
+-- lib/
    +-- animations.ts
```

## Customization

### Update Personal Info

Edit `src/data/resume.ts` to update:
- Personal information
- Work experience
- Education
- Skills
- Projects

### Add Profile Image

Place your profile image at `public/profile.jpg` (recommended size: 800x1000px).

### Add Resume PDF

Place your CV at `public/Noor_Ul_Amin_CV.pdf` for the download feature.

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/naborofk/my-portfolio)

### Other Platforms

Works with any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- Docker

## License

MIT License - feel free to use this template for your own portfolio!

---

Built with by Noor Ul Amin
