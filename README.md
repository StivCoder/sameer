# Sameer Cattle Breeders — Website

5-page site (Home, About, Gallery, Contact, Careers) with Supabase-backed
bookings, careers applications, and a photo gallery.

## 1. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor → New query**, paste the contents of `supabase-schema.sql`, and run it.
3. Go to **Storage → New bucket**, name it `gallery-images`, and set **Public bucket** to ON.
4. Go to **Project Settings → API** and copy your **Project URL** and **anon public key**.

## 2. Configure the site

Open `js/config.js` and fill in:

- `SUPABASE_URL` — your project URL
- `SUPABASE_ANON_KEY` — your anon public key
- `WHATSAPP_NUMBER` — the farm's WhatsApp number, international format, digits only (e.g. `2547XXXXXXXX`)
- `PHONE_DISPLAY`, `EMAIL`, `ADDRESS` — contact details shown on the site
- `ADMIN_PASSCODE` — passcode gating the gallery upload panel (see security note below)

In `contact.html`, update the Google Maps embed URL's `q=` parameter with your exact location.

## 3. Run locally

No build step — it's plain HTML/CSS/JS. Just open `index.html` in a browser,
or serve the folder with any static server, e.g.:

```
npx serve .
```

## 4. Deploy

Drag-and-drop the folder onto [Netlify](https://app.netlify.com/drop), or connect
the folder to Vercel/GitHub Pages/any static host. No server-side code required —
Supabase is called directly from the browser.

## Where things live

| Feature | File(s) |
|---|---|
| Shared design tokens & styles | `css/style.css` |
| Site config (Supabase keys, contact info) | `js/config.js` |
| Nav, WhatsApp links, scroll reveal | `js/main.js` |
| Booking form → `bookings` table | `js/booking.js` (used on `index.html`) |
| Gallery fetch + admin upload → Storage | `js/gallery.js` (used on `index.html` and `gallery.html`) |
| Careers form → `applications` table | `js/careers.js` (used on `careers.html`) |
| Database schema & storage policies | `supabase-schema.sql` |

## ⚠️ Security note on the gallery admin panel

The upload panel on `gallery.html` is gated by a passcode set in `js/config.js`.
This is **convenience, not real security** — the passcode lives in a file anyone
can view in their browser, and the storage policy currently allows any visitor to
upload. This is fine for a low-risk MVP, but before this goes fully live, replace
it with **Supabase Auth**:

1. Enable **Email** auth (or a magic link) for the farm owner's account in Supabase.
2. Change the storage upload policy in `supabase-schema.sql` from `to anon` to `to authenticated`.
3. Replace the passcode form in `gallery.html`/`gallery.js` with a real Supabase
   Auth sign-in.

## Extending later

- Bookings and applications are readable from the **Table Editor** in Supabase
  right away — no extra dashboard needed for a v1.
- To notify the farm owner by email/WhatsApp on new bookings, add a
  [Supabase Database Webhook](https://supabase.com/docs/guides/database/webhooks)
  on `insert` to `bookings`/`applications`.
