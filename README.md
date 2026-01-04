# Anuj Chandrakar - Portfolio

A modern, premium portfolio website built with Next.js 14, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Modern UI/UX** - Clean, minimal design with smooth animations
- **Fully Responsive** - Works seamlessly on all devices
- **Dark Mode** - Beautiful dark theme with gradient accents
- **Performance Optimized** - Built with Next.js App Router
- **SEO Ready** - Optimized meta tags and semantic HTML
- **Accessible** - Follows WCAG guidelines

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Language**: TypeScript

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page component
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, About, Skills, Projects, etc.
│   └── ui/              # Reusable UI components
├── hooks/               # Custom React hooks
└── lib/                 # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors
Edit the CSS variables in `src/app/globals.css`:
```css
:root {
  --primary: 263 70% 58%;    /* Violet */
  --secondary: 217 91% 60%;  /* Blue */
  --accent: 187 78% 43%;     /* Cyan */
}
```

### Content
Update your personal information in the respective section components:
- `src/components/sections/Hero.tsx` - Name, title, stats
- `src/components/sections/About.tsx` - Bio and highlights
- `src/components/sections/Skills.tsx` - Technical skills
- `src/components/sections/Projects.tsx` - Project details
- `src/components/sections/Achievements.tsx` - Achievements
- `src/components/sections/Contact.tsx` - Contact info

### Social Links
Update social links in:
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/sections/Contact.tsx`

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Acknowledgments

- Design inspired by modern startup landing pages
- Icons from [Lucide](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)
