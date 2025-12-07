# DataHarmony Landing Page

A modern, conversion-focused landing page for DataHarmony - the one-click CSV cleaning tool for accountants.

![DataHarmony](https://via.placeholder.com/800x400/0a0e17/22d3ee?text=DataHarmony)

## 🚀 Quick Start

### Local Development

1. **Clone or download** this repository
2. **Open in browser**: Simply open `index.html` in your browser
   
   Or use a local server for best results:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (npx)
   npx serve
   
   # Using PHP
   php -S localhost:8000
   ```
3. Visit `http://localhost:8000`

### Setup Email Collection

This landing page uses [FormSubmit.co](https://formsubmit.co) for email collection - it's free, requires no backend, and works instantly.

**To activate email collection:**

1. Open `index.html`
2. Find all instances of:
   ```html
   action="https://formsubmit.co/YOUR_EMAIL@example.com"
   ```
3. Replace `YOUR_EMAIL@example.com` with your actual email address
4. Submit the form once to activate (FormSubmit will send you a confirmation email)
5. Click the confirmation link - you're done!

**Optional FormSubmit features** (add as hidden inputs):
```html
<input type="hidden" name="_next" value="https://yoursite.com/thank-you">
<input type="hidden" name="_autoresponse" value="Thanks for joining the DataHarmony waitlist!">
```

## 📦 Deployment

### Option 1: GitHub Pages (Recommended - Free)

1. Create a GitHub repository
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/dataharmony-landing.git
   git push -u origin main
   ```
3. Go to repository **Settings** → **Pages**
4. Under "Source", select **main** branch
5. Click **Save**
6. Your site will be live at `https://YOUR_USERNAME.github.io/dataharmony-landing/`

### Option 2: Netlify (Free)

**Via Drag & Drop:**
1. Go to [netlify.com](https://netlify.com)
2. Drag your project folder to the deploy area
3. Done! You'll get a `.netlify.app` URL

**Via CLI:**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

### Option 3: Vercel (Free)

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 4: Cloudflare Pages (Free)

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect your GitHub repository
3. Set build output directory to `/` (root)
4. Deploy

## 📁 File Structure

```
dataharmony-landing/
├── index.html      # Main HTML file
├── styles.css      # All styles (CSS variables, responsive)
├── script.js       # Modal, forms, interactions
└── README.md       # This file
```

## 🎨 Customization

### Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --color-primary: #22d3ee;      /* Cyan accent */
    --color-accent: #a78bfa;        /* Purple secondary */
    --color-bg: #0a0e17;            /* Dark background */
    --color-surface: #1a2234;       /* Card background */
}
```

### Fonts

The page uses:
- **Outfit** - Modern geometric sans-serif for headings/body
- **JetBrains Mono** - Monospace for code/data display

To change, update the Google Fonts link in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet">
```

### Content

All text content is in `index.html`. Key sections:
- Hero headline/subheadline (lines ~45-55)
- Features (lines ~100-150)
- Footer (lines ~180-195)

## 🔌 Alternative Email Collection Options

### Airtable

1. Create an Airtable base with columns: Email, Role, Timestamp
2. Get your API key from [airtable.com/api](https://airtable.com/api)
3. Replace the form handler in `script.js`:

```javascript
const response = await fetch('https://api.airtable.com/v0/YOUR_BASE_ID/Waitlist', {
    method: 'POST',
    headers: {
        'Authorization': 'Bearer YOUR_API_KEY',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        fields: {
            Email: formData.get('email'),
            Role: formData.get('role'),
            Timestamp: new Date().toISOString()
        }
    })
});
```

### Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Create a `waitlist` table with columns: id, email, role, created_at
3. Enable Row Level Security and add insert policy
4. Replace form handler:

```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient('YOUR_SUPABASE_URL', 'YOUR_ANON_KEY')

const { error } = await supabase
    .from('waitlist')
    .insert([{ 
        email: formData.get('email'), 
        role: formData.get('role') 
    }])
```

## ✨ Enhancement Ideas

### Analytics

**Plausible (Privacy-focused):**
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

**Google Analytics:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
</script>
```

### A/B Testing

Use [Splitbee](https://splitbee.io) or [PostHog](https://posthog.com):
```javascript
// Track button clicks
splitbee.track('waitlist_signup', { source: 'hero_button' });
```

### Email Automation

Connect FormSubmit to:
- **Mailchimp** - Add subscribers to a list
- **ConvertKit** - Trigger welcome sequences
- **Zapier** - Connect to any app

### Additional Features

1. **Social Proof** - Add testimonial quotes
2. **Demo Video** - Embed a Loom walkthrough
3. **FAQ Section** - Address common questions
4. **Blog/Resources** - SEO content
5. **Exit Intent Popup** - Capture leaving visitors
6. **Cookie Consent** - GDPR compliance

## 🖼️ Suggested Assets

### Free Illustrations
- [unDraw](https://undraw.co/illustrations) - Search "data", "spreadsheet", "analytics"
- [Storyset](https://storyset.com) - Business & technology illustrations
- [Humaaans](https://humaaans.com) - Mix-and-match people illustrations

### Icons
- [Heroicons](https://heroicons.com) - Already used in the design
- [Lucide](https://lucide.dev) - Similar style, more options
- [Phosphor](https://phosphoricons.com) - Flexible icon family

### Stock Photos
- [Unsplash](https://unsplash.com) - Search "accounting", "spreadsheet", "office"
- [Pexels](https://pexels.com) - Free stock photos

## 📄 License

MIT License - feel free to use for your own projects.

---

Built with ❤️ for accountants who deserve better tools.

