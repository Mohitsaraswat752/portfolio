# Mohit Saraswat — Portfolio

Developer portfolio built with React, Vite, and Tailwind CSS featuring a deep navy dark mode, clean light mode, teal accents, and an interactive client-side SHA-256 File Integrity Checker.

## Quick Start

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
public/
└── favicon.svg                  # Navy/teal monogram favicon
src/
├── main.jsx                     # React entry point
├── App.jsx                      # Root layout with skip link and main sections
├── index.css                    # CSS variable color tokens, typography, and motion rules
├── data/
│   └── content.js               # Centralized portfolio content and verified project URLs
├── hooks/
│   ├── useTheme.js              # System-aware dark/light theme hook with localStorage persistence
│   └── useFadeIn.js             # Existing IntersectionObserver helper
└── components/
    ├── Navbar.jsx               # Sticky header with active section tracking and theme switcher
    ├── Hero.jsx                 # Two-column hero layout
    ├── FileIntegrityChecker.jsx # Live Web Crypto API SHA-256 baseline checker
    ├── About.jsx                # About section
    ├── Skills.jsx               # Compact grouped skills list
    ├── Projects.jsx             # Featured, medium, and compact More Projects tiers
    ├── Education.jsx            # Education section
    ├── Contact.jsx              # Verified GitHub, LinkedIn, and email links
    └── Footer.jsx               # Footer
```

## Updating Content

Edit `src/data/content.js` to update:
- Personal info, bio, GitHub, LinkedIn, and email links
- Skills categories
- Featured, medium, and additional projects (including `screenshot` for Student Task Manager)
- Education details

## Tech Stack

- **React 18** — Component-based UI
- **Vite 6** — Build tool and dev server
- **Tailwind CSS 3** — Utility-first styling backed by CSS variables
- **Lucide React** — Icons
- **Web Crypto API** — Client-side SHA-256 hashing
