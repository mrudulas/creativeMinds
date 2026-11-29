# Creative Minds Play School Website

A responsive React + Vite static website with reusable components and routes. Designed as an original school website inspired by the types of sections found on the supplied reference site.

## Pages included

- Home `/`
- About Us `/about`
- Programs `/programs`
- Activities `/activities`
- Our Team `/staff`
- Celebrations `/celebrations`
- Fee Structure `/fees`
- Gallery `/gallery`
- Admissions `/admissions`
- Contact `/contact`

## Requirements

- Node.js 20.19+ or 22.12+ recommended
- npm

## Run locally

```bash
cd Creative Minds Play School
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Create and preview production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy free on Cloudflare Pages

1. Create a GitHub repository and push this project to it.
2. Sign in to Cloudflare and open **Workers & Pages**.
3. Choose **Create application → Pages → Import an existing Git repository**.
4. Select your GitHub repository.
5. Configure:
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
6. Select **Save and Deploy**. Cloudflare will provide a `*.pages.dev` URL.
7. Future pushes to `main` automatically trigger a new deployment.

You can also deploy the built static site using Wrangler:

```bash
npm run build
npx wrangler pages deploy dist
```

## Important before publishing

- Replace the sample address, phone number and email in `src/components/Layout.jsx` and `src/pages/Pages.jsx`.
- The `.example` email is a reserved placeholder and will not receive messages.
- Update the sample fees, events, age ranges and program descriptions to match your school.
- Replace sample Unsplash photos with school-owned images. Obtain parent/guardian consent before publishing identifiable photos of children.
- The enquiry form is a front-end demo only. It currently displays a message and does not send or store enquiries. Connect Formspree, Basin, or a Cloudflare Pages Function before using it for real admissions.
- Social links and the map are placeholders.

## Customization

- Navigation and footer: `src/components/Layout.jsx`
- Page content: `src/pages/Pages.jsx`
- Styling and responsive layout: `src/styles.css`
- Route mapping: `src/App.jsx`
