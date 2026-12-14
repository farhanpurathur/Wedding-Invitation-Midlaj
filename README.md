# Digital Wedding Invitation — Aswlahi Muhammed Midlaj Hudawi & Mufeeda Mahdiyya

A mobile-first, cinematic digital wedding invitation inspired by royal burgundy velvet, antique gold filigree, and timeless Nikkah elegance.

## Project Structure

- `index.html` — Semantic mobile-first invitation structure & WhatsApp Open Graph preview tags.
- `config.js` — **Single editable file** for all names, date, time, venue, Google Maps URL, Islamic quote, invitation message, photos, gallery items, and music.
- `styles.css` — Responsive luxury theme (deep burgundy `#430918`, champagne ivory `#F9F2E7`, antique gold `#D4AF37`).
- `script.js` — Curtain reveal, smooth audio fade-in, metallic gold scratch-to-reveal canvas, flower/petal burst physics, live countdown, gallery lightbox, `.ics` calendar export, and WhatsApp sharing.
- `assets/images/` — Contains `couple-main.jpg`, `curtain-cover.jpg`, `palace-arch.jpg`, and `og-preview.jpg`.
- `assets/audio/` — Contains `wedding-theme.wav` (seamless romantic felt-piano & harp background music).

## How to Edit Details

Open `config.js` in any text editor and modify the values inside `window.WEDDING_CONFIG`:
1. **Names / Tagline**: `couple.groomFullName`, `couple.brideFullName`, `couple.monogram`
2. **Date / Time / Countdown**: `event.dateDisplay`, `event.timeDisplay`, `event.isoStart`
3. **Venue & Map Link**: `venue.name`, `venue.mapUrl`
4. **Photos & Gallery**: Replace files in `assets/images/` or add new entries to `gallerySection.items`
5. **Music**: Drop your `.mp3` or `.wav` into `assets/audio/` and update `music.src`

## Hosting for WhatsApp Preview

1. Upload the folder to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.
2. Once you have your live HTTPS link (e.g. `https://your-invite.vercel.app`), update `og:image` and `twitter:image` in `index.html` to the full HTTPS URL (`https://your-invite.vercel.app/assets/images/og-preview.jpg`) so WhatsApp displays the rich preview card immediately when shared.
