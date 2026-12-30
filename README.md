# श्री अग्रवाल समाज — करौली (Agarwal Samaj Website)

A bilingual (**हिंदी / English**) royal Saffron, Maroon & Gold static website built with pure HTML, CSS, and JavaScript.

## Features
- **Bilingual Switch (`हिंदी | EN`)** with persistent preference
- **Maharaja Agrasen Heritage & 18 Gotras Explorer** (searchable with Rishi details modal)
- **Executive Committee / Karyakarini** (wing filters + Admin photo & data editing)
- **News & Notice Board + Events & RSVP** (Operator/Admin CRUD + auto-synced Hero card)
- **Photo Gallery with Lightbox** (`←`, `→`, `Esc` support + Admin photo upload)
- **Samaj Janganana (Census)** (live KPIs, gotra breakdown bars, login-gated entry form & CSV export)
- **Vivah Parichay (Matrimonial)** (Bride/Groom & Gotra filters, biodata modal & submission)
- **Admin Theme, Graphics & Live Inline Text Studio** (4 presets, custom colors, hero/portrait/logo/builder photo & inline text editing)
- **Website Builder Credit Card** in footer

## GitHub Pages Deployment
1. Push or upload all files (`index.html`, `.nojekyll`, `css/`, `js/`, `assets/`) to the root of a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
4. Wait 1–2 minutes and open your live URL: `https://<username>.github.io/<repo-name>/`.

> **Note:** All dynamic edits (census, news, events, theme, photos, text) are stored in browser `localStorage` for demo use. For shared multi-device updates and production authentication, connect a backend such as Firebase or Supabase.
