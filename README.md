# Aishat Ize Muhammed | Ayoosh-Tech Portfolio

A personal portfolio for Aishat Ize Muhammed, Software Developer, Kano, Nigeria.
Built with React, Vite, Tailwind CSS, Framer Motion, Lucide and React Icons.

## 1. Brand and appearance

The navigation uses the **AT** monogram for Ayoosh-Tech. The sun/moon control in the header switches between dark and light themes. Your choice is saved in this browser and remains selected on your next visit. Dark mode is the default.

To change the brand name or monogram, edit `src/data/site.js`.

## 2. Run it

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # local development at http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

Open the folder in VS Code, then run the commands above in the integrated terminal.

## 3. Where to edit things

Almost all content lives in `src/data/`. You should not need to touch components to update the site.

| File | What it controls |
| --- | --- |
| `src/data/site.js` | Name, social links, public email, CV path, EmailJS settings |
| `src/data/projects.js` | Projects, categories, screenshots, live and GitHub links |
| `src/data/certificates.js` | Credentials, categories, certificate files |
| `src/data/experience.js` | Professional journey timeline and dates |
| `src/data/skills.js` | Skills grouped by area, and capability tags |

Section copy (About text, hero headline, story chapters) lives in `src/components/About.jsx`, `Hero.jsx` and `Journey.jsx`.

## 4. Common updates

**Add a new project.** Open `src/data/projects.js` and copy one object in the `projects` array. Give it a unique `id`, pick a `category` from the list at the top of the file, and set `status` to `deployed`, `in-development` or `concept`. Leave `liveUrl` or `githubUrl` as `''` if you do not have them. The card appears automatically.

**Change a project screenshot.** Put the image in `public/images/projects/`, for example `hvolt.png`. Then set the project's `image` to `'/images/projects/hvolt.png'`. Until you do this, the project shows placeholder artwork. Images that fail to load are hidden, so they never appear broken.

**Add a certificate.** Copy the file (JPG, PNG or PDF) into `public/images/certificates/`. In `src/data/certificates.js`, set the entry's `file` to the path, set `hasFile: true`, and fill in `date` if you know it.

**Replace a certificate placeholder.** Do the same as above on the existing entry. The placeholder is replaced automatically.

**Update your CV.** Replace `public/cv/Aishat-Ize-Muhammed-CV.pdf` with your new file. If you use a different file name, update `cvPath` in `src/data/site.js`.

**Change social links.** Edit the `socials` array in `src/data/site.js`. The same links are used in the hero, contact section and footer.

**Update your contact email.** Set `email` in `src/data/site.js`. The email link appears in the contact section once it is filled in.

**Update experience and achievements.** Edit `src/data/experience.js` for the timeline. Set `date` to a string such as `'2024 – 2025'` when you have confirmed it. Leave it `null` to show "Date to be added". The About achievement cards are in `src/components/About.jsx`.

**Add a project URL later.** For SolarLink and SmartChem Toolkit, set `liveUrl` in `src/data/projects.js` once you have the correct link. Until then the card shows "Live link coming soon" or "Concept stage".

## 5. Connect the contact form (EmailJS)

The form does not send anything until EmailJS is configured. This is intentional, so the site never pretends to send messages.

1. Create a free account at https://www.emailjs.com.
2. Add an email service (for example Gmail) and note its **Service ID**.
3. Create an email template. Use these variables in the template body: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`. Note its **Template ID**.
4. Copy your **Public Key** from the Account page.
5. Paste the three values into `emailjs` in `src/data/site.js`.
6. Run `npm run dev` and submit a test message.

## 6. Deploy

Run `npm run build` and upload the `dist` folder to Netlify, Vercel or Render. For Netlify, drag the `dist` folder into the deploy area. For Vercel or Render, use the build command `npm run build` and the output directory `dist`.

## 7. Project structure

```
src/
  components/   Page sections and reusable pieces (Modal, Placeholder, cards)
  data/         All editable content
  pages/        Home.jsx composes the sections in order
  App.jsx       Root component and motion settings
  main.jsx      Entry point
  index.css     Global styles and design tokens
public/
  cv/           CV PDF
  images/       Project screenshots and certificate files
  favicon.svg
```

## 8. Accessibility and motion

The site uses semantic landmarks, labelled controls, keyboard-accessible menus and dialogs (Escape closes them, focus stays inside), visible focus rings, and reduced-motion support. Animations are turned down automatically for visitors who have reduced motion enabled in their operating system.

## 9. Notes

- Dates, statistics and certificate details are deliberately left blank until you confirm them.
- The Open Graph preview image is not included. To add one, place an image at `public/images/og-cover.png` and add an `og:image` tag in `index.html`.
- The story chapters in `src/components/Journey.jsx` are written as a draft. Read them through and adjust the wording so it sounds like you.


## Project screenshots

The supplied project screenshots have been placed in `public/images/projects/` and connected to the project data in `src/data/projects.js`.

- `hvolt.png` — HVolt dark-mode screenshot
- `hvolt-light.png` — HVolt light-mode alternative
- `agrolink.png` — AgroLink dark-mode screenshot
- `agrolink-light.png` — AgroLink light-mode alternative
- `nomalens.png` — NomaLens AI
- `hungivo.png` — Hungivo
- `solarlink.png` — SolarLink
- `quefore.png` — QueFore

To change a project's screenshot, replace its image file in `public/images/projects/` while keeping the same filename, or update the corresponding `image` path in `src/data/projects.js`.

The NombaFlow screenshot is included separately in `public/images/projects/extras/nombaflow-extra.png`. It has not been added to the portfolio projects list because it was not part of the previously approved project list. Add it only if you want NombaFlow showcased as one of your projects.


## Portfolio media and credentials

The latest portfolio package includes the supplied illustrated profile character, SmartChem Toolkit preview, HVolt first-place recognition image, and the certificate files provided for the credentials gallery.

- Profile illustration: `public/images/profile/ayoosh-avatar.png`
- SmartChem Toolkit project image: `public/images/projects/smartchem-toolkit.png`
- HVolt first-place recognition: `public/images/awards/hvolt-first-place.jpg`
- Original credential files: `public/images/certificates/`
- Credential titles, categories and file paths: `src/data/certificates.js`

The profile illustration supplied was a static PNG, not an animated GIF. The page applies a subtle CSS floating motion to it; visitors do not need a video or animation file. The HVolt award image also appears in the HVolt project details.

To run locally:
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed in the terminal.

The certificate gallery links to the original files supplied. Where an issuer or date was not clearly stated in a file, the portfolio does not invent one.
