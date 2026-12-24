# Mohit Saraswat — Portfolio

Developer portfolio built with React, Vite, and Tailwind CSS featuring a deep navy dark mode, clean light mode, teal accents, a live client-side SHA-256 File Integrity Checker, LeetCode stat cards, and tiered project showcases.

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
├── favicon.svg                  # Navy/teal monogram favicon
├── og-image.png                 # Social preview card (1200×630)
├── resume.pdf                   # Downloadable resume
├── taskflow-login.png           # Student Task Manager login screenshot
└── taskflow-register.png        # Student Task Manager register screenshot
src/
├── main.jsx                     # React entry point
├── App.jsx                      # Root layout with skip link and main sections
├── index.css                    # CSS variable color tokens, typography, and motion rules
├── data/
│   └── content.js               # Centralized portfolio content and verified links/stats
├── hooks/
│   ├── useTheme.js              # System-aware dark/light theme hook with localStorage persistence
│   └── useFadeIn.js             # Existing IntersectionObserver helper
└── components/
    ├── Navbar.jsx               # Sticky header with active section tracking and theme switcher
    ├── Hero.jsx                 # Two-column recruiter-focused hero layout
    ├── FileIntegrityChecker.jsx # Live Web Crypto API SHA-256 baseline checker
    ├── About.jsx                # About section
    ├── Skills.jsx               # Compact grouped skills grid
    ├── CodingProfiles.jsx       # LeetCode stat cards (no screenshot, rating, or bio)
    ├── Projects.jsx             # Featured, medium, and More Projects tiers
    ├── Education.jsx            # Education section with expected graduation year
    ├── Contact.jsx              # Verified GitHub, LinkedIn, and email links
    └── Footer.jsx               # Footer
```

## Updating Content

Edit `src/data/content.js` to update links, LeetCode stats, projects, education details, or `myRole` on the group File Integrity Monitor project.

## Tech Stack

- **React 18** — Component-based UI
- **Vite 6** — Build tool and dev server
- **Tailwind CSS 3** — Utility-first styling backed by CSS variables
- **Lucide React** — Icons
- **Web Crypto API** — Client-side SHA-256 hashing
