# Hasnain Tahir — Portfolio (Trionn-style)

Monochrome black / off-white studio-style portfolio with heavy scroll animation,
inspired by the layout and motion style of trionn.com (original content and code).

## Tech / Frameworks
- **Next.js 15** (React framework, Node.js par chalta hai)
- **React 18** — components
- **GSAP + ScrollTrigger** — scroll animation (pin, scrub, horizontal gallery)
- **Lenis** — smooth inertial scrolling
- **Three.js** — real-time 3D hero object (rotates, scroll se spin hota hai)

## VS Code mein chalana
1. Is folder ko VS Code mein open karo (`File > Open Folder`).
2. Terminal kholo: `` Ctrl + ` ``
3. Pehli dafa ye chalao:
   ```bash
   npm install
   ```
4. Phir website start karo:
   ```bash
   npm run dev
   ```
5. Browser mein kholo: http://localhost:3000

Band karne ke liye terminal mein `Ctrl + C` dabao.

## Folder structure
```
app/
  layout.js      — page title / SEO
  page.js        — home page
  globals.css    — saara design (colours yahan se badlo)
components/
  Header.jsx     — fixed header + full-screen menu
  Hero.jsx       — bara heading, cycling word, orbit object
  Sections.jsx   — About (word scrub), marquee, stats
  Projects.jsx   — horizontal scroll gallery
  Services.jsx   — services colour-morph + stack cards
  Footer.jsx     — contact + giant HASNAIN wordmark
hooks/
  useScrollAnimations.js — saari GSAP scroll animations
public/images/   — tumhari photo + project pictures
```

## Apna content badalna
- Naam / text: `components/` ki files mein
- Projects: `components/Projects.jsx` mein `PROJECTS` list
- Photo: `public/images/hasnain.svg` ko apni photo se replace karo
- Colours: `app/globals.css` ke sab se upar `:root` mein
  (`--black`, `--white`, `--grey`, `--ember` orange accent)

## Deploy (Vercel)
GitHub par push karke Vercel mein import karo — framework khud Next.js detect ho jayega.
Build command: `npm run build`
