# Andrew Ya — Personal Brand Website

**Digital Transformation Partner & IT Project Consultant**

A professional VitePress-based personal brand website showcasing IT consulting and project management services.

---

## 🎯 Overview

This website positions **Andrew Ya** as a premium IT consulting professional, specializing in:

- IT Project Evaluation & Consulting
- Project Management & Quality Control ("Surrogate Client" model)
- Mini Program / H5 Development
- Corporate Websites
- Internal Management Systems (ERP, CRM, WMS)

## ✨ Features

- 🌙 **Dark Theme** — Professional dark mode with blue accent colors
- 📱 **Responsive Design** — Mobile-first, works on all devices
- 🗂️ **Structured Navigation** — Home, Services, About, Portfolio, Contact
- ⚡ **Fast Loading** — Built with VitePress for optimal performance
- 🔍 **SEO Optimized** — Meta tags, semantic HTML, structured content
- 🎨 **Modern UI** — Clean, professional design with smooth animations

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/andrewya/andrew-site.git
cd andrew-site

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Build static site
npm run build

# Preview production build
npm run preview
```

---

## 📁 Project Structure

```
andrew-site/
├── docs/
│   ├── .vitepress/
│   │   ├── config.js          # VitePress configuration
│   │   └── theme/
│   │       ├── index.js        # Theme configuration
│   │       └── custom.css      # Custom styles (dark theme)
│   ├── public/
│   │   ├── logo.svg            # Site logo
│   │   └── favicon.svg         # Favicon
│   ├── index.md                # Home page
│   ├── about.md                # About page
│   ├── contact.md              # Contact page
│   ├── services/               # Services section
│   │   ├── index.md
│   │   ├── consulting.md
│   │   ├── project-management.md
│   │   ├── mini-program.md
│   │   ├── website.md
│   │   └── erp.md
│   └── portfolio/              # Portfolio section
│       ├── index.md
│       ├── supply-chain.md
│       ├── ecommerce.md
│       └── robotics.md
├── package.json
└── README.md
```

---

## 🎨 Design System

### Colors

| Purpose | Hex | Usage |
|---------|-----|-------|
| Primary Blue | `#3b82f6` | Buttons, links, accents |
| Dark Background | `#0f172a` | Main background |
| Card Background | `#1e293b` | Feature cards, sections |
| Text Primary | `#f1f5f9` | Headings, important text |
| Text Secondary | `#cbd5e1` | Body text |
| Text Muted | `#94a3b8` | Captions, metadata |

### Typography

- **Headings**: System font stack (SF Pro, Segoe UI, Roboto)
- **Body**: System font stack with optimized rendering
- **Code**: Monospace for code blocks

---

## 📝 Content Sections

### Home Page
- Hero section with value proposition
- Service cards (5 core services)
- Call-to-action buttons

### Services (5 Detailed Pages)
1. IT Project Evaluation & Consulting — ¥2,000-5,000
2. Project Management & QA — 10-15% or ¥15K/month
3. Mini Program / H5 Development — ¥8,000-25,000
4. Corporate Website — ¥5,000-15,000
5. Internal Management Systems — ¥20,000-80,000

### About
- Professional background
- Education (Fukuoka Institute of Technology)
- Technical + Management skills
- Language capabilities (Japanese N1, English)

### Portfolio (3 Case Studies)
1. Agricultural Supply Chain Digitalization — ¥1M+ project
2. Multi-Platform E-Commerce — ¥7.5M transactions
3. Robotics Project Delivery — 3-robot deployment

### Contact
- Contact information
- Service inquiry form
- Availability calendar

---

## 🔧 Customization

### Updating Content

All content is in Markdown files under `docs/`. Edit any `.md` file to update content.

### Changing Colors

Edit `docs/.vitepress/theme/custom.css` to modify the color scheme:

```css
:root {
  --vp-c-brand-1: #your-color;
  --vp-c-bg: #your-background;
  /* ... */
}
```

### Adding Pages

1. Create a new `.md` file in `docs/`
2. Add the page to navigation in `docs/.vitepress/config.js`

---

## 🌐 Deployment

### Deploy to GitHub Pages

```bash
# Build the site
npm run build

# Deploy to GitHub Pages
# (Add your deployment script)
```

### Deploy to Vercel / Netlify

Connect your repository to Vercel or Netlify. The build command is `npm run build` and the output directory is `docs/.vitepress/dist`.

### Deploy to Custom Server

```bash
# Build
npm run build

# Copy docs/.vitepress/dist to your server
scp -r docs/.vitepress/dist user@your-server:/var/www/andrew-site
```

---

## 📄 License

All rights reserved. This website and its content are proprietary to Andrew Ya.

---

## 📬 Contact

- **Email**: andrew@andrewya.com
- **LinkedIn**: [linkedin.com/in/andrewya](https://linkedin.com/in/andrewya)
- **GitHub**: [github.com/andrewya](https://github.com/andrewya)

---

*Built with [VitePress](https://vitepress.dev/) — A Vite-powered static site generator*
