# North Wales Reflections — Website

Redesigned website for North Wales Reflections counselling practice, Colwyn Bay.

## Pages

| File | Page |
|------|------|
| `index.html` | Homepage |
| `about.html` | About Us |
| `team.html` | Our Team |
| `services.html` | Services |
| `prices.html` | Prices |
| `faq.html` | FAQ |
| `contact.html` | Contact |
| `privacy.html` | Privacy Policy |

## Shared files

- `style.css` — all shared styles (nav, footer, colours, typography, utilities)
- `shared.js` — injects nav and footer into every page, initialises scroll reveal

## Things Sally needs to fill in

Search for `[PLACEHOLDER]` across all files — these mark spots where real content is needed:

- **About page** — practice story, values copy
- **Team pages** — each counsellor's personal bio detail
- **Services page** — expanded descriptions for individual/couples services
- **Prices page** — payment methods, cancellation policy
- **FAQ page** — waiting times, payment details, cancellation details
- **Contact page** — form is demo only (no backend) — needs connecting to a real form service (e.g. Formspree, EmailJS)
- **Privacy page** — full GDPR-compliant policy needed before going live
- **Testimonials** — two of the three on the homepage are placeholder — replace with real quotes
- **Team photos** — placeholder initials used throughout — replace photo divs with real `<img>` tags

## Hosting on GitHub Pages

1. Push this repo to GitHub
2. Go to Settings → Pages
3. Set source to `main` branch, root folder
4. Site will be live at `https://[username].github.io/[repo-name]/`

## Notes

- No tracking, no cookies, no external dependencies beyond Google Fonts
- Mobile responsive throughout
- Booking portal links to existing Zanda Health portal
- Contact form is UI-only (demo submit) — needs a backend or Formspree integration before going live
