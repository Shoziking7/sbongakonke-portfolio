# Sbongakonke Shozi — Portfolio

A premium, dark-themed personal portfolio for **Sbongakonke Shozi**, ICT student at
Durban University of Technology, aimed at IT Support / Networking / Cloud employers
and graduate programmes. Built with plain HTML, CSS and JavaScript — no build step,
no framework required.

## What's inside

```
sbongakonke-portfolio/
├── index.html                  ← all page content and structure
├── README.md
├── package.json                ← optional, only for the dev-server scripts below
│
├── assets/
│   ├── images/                 ← project screenshots go here
│   ├── certificates/           ← certificate images go here
│   └── Sbongakonke-Shozi-CV.pdf   ← put your real CV here (see below)
│
├── css/
│   └── style.css               ← all styling / design tokens
│
├── js/
│   └── script.js               ← nav, animations, Skills/Projects/Certifications
│                                  data, project modal, contact form validation
│
└── favicon/
    └── favicon.svg
```

---

## 1. Open the project in Visual Studio Code

1. Unzip the project folder.
2. Open VS Code → **File → Open Folder…** → select `sbongakonke-portfolio`.
3. Install the **Live Server** extension (by Ritwick Dey) from the Extensions
   panel — this gives you auto-reload while you edit.

## 2. Install dependencies

There are no required dependencies — this is plain HTML/CSS/JS. `package.json`
only exists so you can optionally run a local server via `npx`. If you'd like
to use it:

```bash
npm install
```

(This installs nothing itself; the `start`/`dev` scripts just call `npx`.)

## 3. Run it locally

**Option A — Live Server (recommended, easiest in VS Code):**
Right-click `index.html` → **Open with Live Server**.

**Option B — npm script:**
```bash
npm start
```
Then open the printed local URL (default `http://localhost:5500`).

**Option C — just open the file:**
Double-click `index.html`. Everything works without a server, though a local
server is recommended so relative asset paths behave exactly like production.

## 4. Add your CV

Place your real CV PDF at:

```
assets/Sbongakonke-Shozi-CV.pdf
```

The **Download CV** and **View CV** buttons already point to this exact path
— no code changes needed once the file is there.

## 5. Add certificate images

Drop certificate images or exported PDFs into `assets/certificates/`. Then
open `js/script.js`, find the `CERTS` array near the top, and:
- add an `image` field pointing at your file, and
- set `verifyUrl` to a real verification link once you have one (leave it
  `null` to keep showing "Certificate available upon request").

## 6. Add project screenshots

Drop images into `assets/images/`. In `js/script.js`, find the `PROJECTS`
array and add an `image` field per project, then swap the placeholder icon
markup in the `.project-media` / `.modal-shot` sections for an `<img>` tag.

## 7. Replace placeholder contact information

Search the project for these two placeholders and replace them with your
real details:

- `your.email@example.com` (appears in `index.html` and the footer)
- `https://linkedin.com/in/your-profile` (appears in `index.html` and the footer)

Your GitHub link (`https://github.com/shoziking7`) is already wired up.

## 8. Connect the contact form to a real backend

The contact form validates on the front end only — it does **not** send
email anywhere yet, by design (no fake backend was created). To make it
functional, pick one:

- **[Formspree](https://formspree.io)** — create a form, then set the
  `<form>`'s `action` attribute to your Formspree endpoint and add
  `method="POST"`.
- **[EmailJS](https://www.emailjs.com)** — include their SDK script and
  call `emailjs.send(...)` inside the `submit` handler in `js/script.js`
  (search for `contactForm`).

## 9. Edit your Experience section

Open `index.html`, find `id="experience"`, and duplicate/edit the
`.timeline-item` blocks with your real company, position, dates and
responsibilities. Nothing there is invented — the current entries are
clearly labelled placeholders for you to replace.

## 10. Deploy the finished site

Any static host works since there's no build step:

- **GitHub Pages** — push this repo to `github.com/shoziking7/<repo-name>`,
  then in the repo settings enable Pages for the `main` branch (root).
- **Netlify** — drag-and-drop the project folder onto
  [app.netlify.com/drop](https://app.netlify.com/drop), or connect the repo
  for auto-deploys.
- **Vercel** — `vercel` CLI or import the GitHub repo at vercel.com — no
  framework preset needed, just "Other".

---

## Before you publish — quick checklist

- [ ] Real CV added at `assets/Sbongakonke-Shozi-CV.pdf`
- [ ] Real email and LinkedIn URL swapped in
- [ ] Project screenshots added (optional but recommended)
- [ ] Certificate images/verification links added if available
- [ ] Experience section filled in with real roles (or removed if none yet)
- [ ] Contact form connected to Formspree/EmailJS if you want to receive messages
- [ ] Test on mobile width (or resize your browser down to ~375px)
- [ ] Check `prefers-reduced-motion` still gives a clean, usable page (your OS
      accessibility settings → Reduce Motion)

## Notes on content accuracy

Every fact in this site (name, university, degree status, certifications,
projects, tech stack, GitHub username) was provided directly and nothing has
been invented. Placeholders (email, LinkedIn, Experience entries, live demo
links, verification URLs) are clearly marked in the code and should be
replaced with real information before this goes live as a professional
portfolio.
