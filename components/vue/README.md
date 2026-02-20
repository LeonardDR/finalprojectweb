# Vue.js Integration with Next.js

This directory contains Vue.js 3 components that can be integrated with the Next.js React application.

## Overview

While Next.js is primarily a React framework, Vue.js components can be integrated in several ways:

1. **Iframe Integration** - Embed Vue.js app in an iframe
2. **Web Components** - Convert Vue components to Web Components
3. **Separate Pages** - Run Vue.js on separate pages/subdomains
4. **SSR Integration** - Advanced setup with Nuxt (alternative)

## Current Setup

The Vue.js components in this directory are examples of what could be implemented with Vue.js alongside the React application.

### Available Components

#### SkillsGallery.vue
An interactive skills display with:
- Categorized skills (Frontend, Backend, Tools)
- Hover animations
- Statistics display
- Responsive grid layout

## Option 1: Iframe Integration (Simplest)

If you want to use the Vue.js SkillsGallery component:

1. **Create a separate Vue.js app** in `public/vue-app/`:

```bash
npm create vite@latest vue-skills -- --template vue
cd public/vue-app
npm install
npm run build  # builds to dist/
```

2. **Create the component** in your Vue app with the SkillsGallery.vue

3. **Embed in React** using an iframe:

```jsx
// components/SkillsSection.tsx
export default function SkillsSection() {
  return (
    <div className="card">
      <iframe 
        src="/vue-app/dist/index.html" 
        style={{width: '100%', height: '600px', border: 'none'}}
      />
    </div>
  )
}
```

## Option 2: Web Components

Convert Vue.js components to Web Components that work in React:

```bash
npm install @vitejs/plugin-vue
```

Then use the Web Component in React:

```jsx
import { defineCustomElement } from 'vue'
import SkillsGallery from './vue/SkillsGallery.vue'

const SkillsElement = defineCustomElement(SkillsGallery)
customElements.define('skills-gallery', SkillsElement)

export default function SkillsSection() {
  return <skills-gallery />
}
```

## Option 3: Run Vue.js Separately

Setup a separate Vue.js application:

1. Create a `/pages` subdirectory for Vue-powered pages
2. Deploy Vue.js app on separate URL
3. Embed or link in React app

### Example:

- React app: `example.com` (Vercel)
- Vue app: `skills.example.com` (separate Vercel project or service)
- Link: Navigate to Vue page when needed

## Option 4: Full Nuxt Integration

For a seamless React + Vue experience, consider using **Nuxt 4** with a micro-frontend architecture:

- Main app: React/Next.js
- Skills section: Nuxt Vue.js app
- Communication: Via postMessage or API

## Current Implementation

The **SkillsSection.tsx** in the main components folder is built with React/Tailwind, providing the same functionality as the Vue.js version while staying within the Next.js ecosystem.

To use Vue.js in the future:

1. Install dependencies: `npm install nuxt @nuxtjs/composition-api`
2. Create `/pages/skills.vue` for a Vue-powered page
3. Access at `/skills` route

## File Structure

```
components/
├── vue/
│   ├── README.md                 # This file
│   ├── SkillsGallery.vue        # Vue skills component
│   └── ... (other Vue components)
├── SkillsSection.tsx            # React version (currently used)
└── ... (other React components)
```

## Styling Variables (Vue)

The Vue component uses CSS custom properties:

```css
--bg-dark: #0f1419
--bg-darker: #0a0e17
--text-light: #e8eef5
--text-muted: #9aa5b8
--accent: #00d4ff
--orange: #ff9500
--green: #28a745
```

Update these in a global CSS file to match your theme.

## Performance Considerations

- **React approach** (current): Better performance, fewer HTTP requests
- **Iframe approach**: Isolated styling, slower loading
- **Web Components**: Medium performance, good reusability
- **Separate app**: More complex, slower initial load

## Recommended Approach

For this project, the **React-based SkillsSection.tsx** is recommended because:

1. Faster load times (no additional HTTP request)
2. Consistent styling with rest of app
3. Easier deployment (single Next.js app)
4. Better SEO integration
5. Smoother animations and interactions

If you need Vue.js in the future, you can:
1. Keep React for main features
2. Add Vue.js for specific interactive components
3. Use Micro-frontend architecture to combine both

## Resources

- [Vue.js Documentation](https://vuejs.org/)
- [Nuxt.js for Vue SSR](https://nuxt.com/)
- [Vite for building Vue apps](https://vitejs.dev/)
- [Web Components in Vue](https://vuejs.org/guide/extras/web-components.html)
- [Next.js with Vue](https://nextjs.org/docs/advanced-features/dynamic-import#with-external-libraries)

## Future: Add More Vue.js Components

If you want to add more Vue.js-based sections:

1. Create the `.vue` file in `components/vue/`
2. Build Vue app separately
3. Embed via iframe or Web Components
4. Document in this README

Example new components:
- `ProjectCard.vue` - Interactive project showcase
- `Timeline.vue` - Experience timeline
- `ContactForm.vue` - Interactive contact form
- `BlogPreview.vue` - Blog post previewer
