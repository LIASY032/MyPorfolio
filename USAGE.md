# Usage Guide

## 🎯 Quick Start

### 1. Start Development Server

```bash
npm run dev
```

Then visit `http://localhost:3000` in your browser

### 2. Build Production Version

```bash
npm run build
npm start
```

## 📝 Customize Content

### Update Personal Information

#### 1. Hero Section (HeroSection.tsx)

```typescript
// Modify name
<span className="bg-gradient-to-r from-white via-accent-green to-accent-gold bg-clip-text text-transparent">
  Shiwei Liang  // Change to your name
</span>

// Modify description
<p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
  Passionate about creating futuristic digital experiences, seamlessly blending technology and art
  to craft impressive user interfaces and interactive experiences.  // Change to your description
</p>
```

#### 2. About Me (AboutSection.tsx)

```typescript
// Modify personal introduction
<p className="text-lg text-gray-300 leading-relaxed">
  I am a passionate full-stack developer focused on creating futuristic digital experiences.
  By combining cutting-edge technology with innovative design concepts, I am committed to
  building applications that are both beautiful and functional.  // Change to your introduction
</p>

// Modify statistics
<div className="text-3xl font-cyber font-bold text-accent-green mb-2">3+</div>
<div className="text-gray-400">Years Experience</div>  // Change to your actual data
```

#### 3. Skills (SkillsSection.tsx)

```typescript
const skills: Skill[] = [
  { name: 'React', level: 90, color: 'accent-green', icon: '⚛️' },
  { name: 'Next.js', level: 85, color: 'primary-purple', icon: '▲' },
  // Add or modify your skills
];
```

#### 4. Projects (ProjectsSection.tsx)

```typescript
const projects: Project[] = [
  {
    id: 1,
    title: 'Futuristic Portfolio',  // Change to your project name
    description: 'A futuristic personal portfolio website...',  // Change to project description
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],  // Change to technologies used
    category: 'web',
    link: 'https://your-project.com',  // Change to project link
    github: 'https://github.com/yourusername/project'  // Change to GitHub link
  },
  // Add more projects
];
```

#### 5. Contact Information (ContactSection.tsx)

```typescript
const contactInfo = [
  {
    icon: '📧',
    title: 'Email',
    value: 'shiwei.liang@example.com',  // Change to your email
    link: 'mailto:shiwei.liang@example.com'
  },
  {
    icon: '📱',
    title: 'Phone',
    value: '+86 138-0000-0000',  // Change to your phone
    link: 'tel:+8613800000000'
  },
  // Modify other contact information
];
```

### Modify Color Scheme

Modify colors in `tailwind.config.ts`:

```typescript
colors: {
  'space-dark': '#080820',      // Dark background
  'primary-purple': '#581c87',  // Primary purple
  'accent-green': '#22c55e',    // Accent green
  'accent-gold': '#f59e0b',     // Accent gold
  // Add more colors
}
```

### Add New Pages

1. Create new pages in the `src/app` directory
2. Add navigation links in `Navbar.tsx`
3. Add quick links in `Footer.tsx`

## 🎨 Design Customization

### Modify Fonts

Import new Google Fonts in `layout.tsx`:

```typescript
import { Inter, Orbitron, YourFont } from "next/font/google";
```

### Modify Animations

Customize animations in `globals.css`:

```css
@keyframes your-animation {
  0% { /* Initial state */ }
  100% { /* Final state */ }
}
```

### Add New Components

1. Create new components in the `src/components` directory
2. Import and use them in `page.tsx`

## 🚀 Deployment

### Vercel Deployment (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify Deployment

```bash
npm install -g netlify-cli
netlify deploy
```

### Traditional Server Deployment

```bash
npm run build
# Deploy the .next folder to your server
```

## 🔧 Troubleshooting

### Common Issues

1. **Styles not working**

   - Check Tailwind CSS configuration
   - Ensure class names are correct

2. **Animations not working**

   - Check browser compatibility
   - Ensure CSS animations are properly configured

3. **Responsive issues**

   - Check Tailwind breakpoint configuration
   - Test on different screen sizes

### Performance Optimization

1. **Image Optimization**

   - Use Next.js Image component
   - Compress image files

2. **Code Splitting**

   - Use dynamic imports
   - Optimize component sizes

3. **Caching Strategy**

   - Configure appropriate cache headers
   - Use CDN

## 📞 Support

If you encounter issues, please:

1. Check console error messages
2. Refer to Next.js official documentation
3. Submit an Issue to the project repository

---

**Tip**: It's recommended to regularly backup your custom content to avoid losing it during updates.
