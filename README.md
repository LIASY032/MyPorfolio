# Shiwei Liang - Personal Portfolio

A futuristic personal portfolio website built with Next.js and Tailwind CSS.

## 🚀 Features

- **Futuristic Design**: Color scheme based on deep purple, blue, and green glowing elements
- **Responsive Design**: Perfectly adapted for desktop and mobile devices
- **Smooth Animations**: Using CSS animations and Intersection Observer API
- **Interactive Components**: Dynamic navbar, skill progress bars, project filters, etc.
- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS

## 🎨 Design Philosophy

The website design is inspired by futuristic technology and cyberpunk aesthetics, featuring:

- Dark theme background (deep purple and blue gradients)
- Green glowing elements as primary accent color
- Gold as secondary accent color
- Dynamic star background effects
- Smooth hover and interaction animations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter, Orbitron (Google Fonts)
- **Animations**: CSS Animations + Intersection Observer API

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── StarsBackground.tsx  # Dynamic star background
│   ├── Navbar.tsx           # Navigation bar
│   ├── HeroSection.tsx      # Hero section
│   ├── AboutSection.tsx     # About me
│   ├── SkillsSection.tsx    # Skills showcase
│   ├── ProjectsSection.tsx  # Projects showcase
│   ├── ContactSection.tsx   # Contact form
│   └── Footer.tsx           # Footer
```

## 🚀 Quick Start

1. **Clone the project**

   ```bash
   git clone <repository-url>
   cd MyPorfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Update Personal Information

Edit personal information in each component file:

- `HeroSection.tsx` - Update name and description
- `AboutSection.tsx` - Update about me content
- `ContactSection.tsx` - Update contact information
- `ProjectsSection.tsx` - Update project information

### Modify Color Scheme

Modify custom colors in `tailwind.config.ts`:

```typescript
colors: {
  'space-dark': '#080820',
  'primary-purple': '#581c87',
  'accent-green': '#22c55e',
  'accent-gold': '#f59e0b',
  // ... more colors
}
```

### Add New Projects

Add new projects in the `projects` array in `ProjectsSection.tsx`:

```typescript
{
  id: 7,
  title: 'New Project Name',
  description: 'Project description',
  technologies: ['Tech1', 'Tech2'],
  category: 'web',
  link: 'Project link',
  github: 'GitHub link'
}
```

## 🎯 Main Features

### Navigation Bar

- Fixed top navigation
- Background blur effect on scroll
- Mobile responsive menu

### Hero Section

- Dynamic title animations
- Glowing ring decorations
- Call-to-action buttons

### Skills Showcase

- Progress bar animations
- Skill category cards
- Statistics display

### Project Showcase

- Project category filtering
- Hover effects
- Technology tags

### Contact Form

- Responsive form design
- Contact information cards
- Social media links

## 🌟 Performance Optimization

- Code splitting using Next.js App Router
- Image optimization and lazy loading
- CSS animations using transform and opacity
- Component lazy loading and conditional rendering

## 📱 Responsive Design

The website is fully responsive, supporting the following breakpoints:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🔧 Build and Deploy

### Build Production Version

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## 📄 License

MIT License

## 🤝 Contributing

Welcome to submit Issues and Pull Requests!

## 📞 Contact

- Email: shiwei.liang@example.com
- Phone: +86 138-0000-0000
- Location: Beijing, China

---

**Note**: This is a sample project, please modify personal information and content according to your actual needs.
