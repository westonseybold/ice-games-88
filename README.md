# Ice Games 88 website

Single-page marketing site for Ice Games 88 LLC (portable real-ice rinks), built with React and Vite.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the built site locally
```

## Editing content

- All text, contact details, and gallery entries are in `src/content.js`.
- Styles are in `src/styles.css` (colors are CSS variables at the top).
- Sections live in `src/components/`.

### Photos and logo

Images live in `public/images/` (taken from the original example site): `logo.webp` (original), `logo-light.webp` (lightened lettering, used on the dark header and footer), `sky-lake.webp` (hero and gallery), `portage.webp`, and `kokomo.webp`. To swap a photo, replace the file or point `src/content.js` at a new one. The favicon (`public/favicon.png`) is cropped from the logo.

### Quote form

Submitting the form sends a formatted email (HTML and plain text) through the Worker in `worker/index.js` (`POST /api/quote`), using Cloudflare Email Service via the `EMAIL` binding in `wrangler.jsonc`. The email comes from `quotes@icegames88.org`, and its reply-to is the visitor, so replying answers them directly. A hidden honeypot field and a minimum fill time filter out simple bots.

One-time Cloudflare setup (free on the Workers Free plan):

1. Email Routing on icegames88.org is enabled, the inbox you read is a verified destination address, and `contact@icegames88.org` forwards to it.
2. In the Worker's **Settings → Variables and Secrets**, add a secret named `QUOTE_TO` set to that verified inbox. On the free plan Cloudflare only sends to verified destination addresses, so the email goes straight to that inbox rather than through `contact@`.

`npm run dev` serves the site only, so the form shows an error there. To test the form locally, run `npx wrangler dev`, which simulates the email and saves it under `.wrangler/tmp/email/`.
## Deploying to Cloudflare Pages

1. Push this repo to GitHub (already done if you are reading this there).
2. In the Cloudflare dashboard go to **Workers & Pages → Create → Pages → Connect to Git** and pick `ice-games-88`.
3. Use these build settings:
   - Framework preset: **React (Vite)** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Production branch: `main`
4. Click **Save and Deploy**. The site goes live at `https://<project-name>.pages.dev`, and every push to `main` redeploys it. Pull requests get their own preview URLs.

### If you connected it as a Worker instead

Cloudflare now often creates a **Worker** (Workers Builds) when you connect a Git repo. That works too: `wrangler.jsonc` in this repo tells it to serve the built `dist/` folder as a static site. Keep the build command `npm run build` and the deploy command `npx wrangler deploy`. Custom domains are added under the Worker's **Settings → Domains & Routes**.

## Connecting your GoDaddy domain

You have two options. Option A is simpler and is what Cloudflare recommends.

### Option A: move DNS to Cloudflare (recommended)

1. In Cloudflare, click **Add a site** (Add a domain), enter your domain, and choose the Free plan.
2. Cloudflare shows two nameservers (for example `xxx.ns.cloudflare.com`).
3. In GoDaddy go to **My Products → your domain → DNS → Nameservers → Change Nameservers**, choose "I'll use my own nameservers", and enter the two Cloudflare nameservers. Your domain stays registered at GoDaddy; only DNS moves.
4. Wait for Cloudflare to show the domain as **Active** (usually under an hour, can take up to 24).
5. In your Pages project go to **Custom domains → Set up a custom domain**, add `yourdomain.com`, then add `www.yourdomain.com` too. Cloudflare creates the DNS records and HTTPS certificate automatically.

If you use GoDaddy email, copy its MX and TXT records into Cloudflare DNS before switching nameservers (Cloudflare usually imports them automatically, but check).

### Option B: keep DNS at GoDaddy

This only works for a subdomain such as `www`, because GoDaddy cannot point the bare domain at a CNAME.

1. In the Pages project, add the custom domain `www.yourdomain.com`.
2. In GoDaddy DNS, add a **CNAME** record: name `www`, value `<project-name>.pages.dev`.
3. In GoDaddy, set up **Forwarding** from `yourdomain.com` to `https://www.yourdomain.com`.
