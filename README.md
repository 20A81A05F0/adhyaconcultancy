# Adhya Consultancy — Website

A responsive, light-themed single-page website for Adhya Consultancy.

## Pages and features

- Hero section with a custom financial dashboard illustration
- All seven services: Accounting, Payroll, GST, TDS, PF, PT and MIS
- Service detail popups with a short scope and handover to the contact form
- About, process, FAQ and contact sections
- Mobile navigation, scroll reveal animations and an accessible FAQ accordion
- Contact form with inline validation; submitting opens the visitor's email app with a pre-filled enquiry
- SEO metadata and structured data

## View the site

Open `index.html` directly in a browser, or start a small local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customise before publishing

1. **Replace the contact details.** The email and phone number are placeholders:
   - `hello@adhyaconsultancy.com`
   - `+91 98765 43210`

   Update them in `index.html` (header, contact section, footer and structured data) and in `CONTACT_EMAIL` near the top of `script.js`.

2. **Connect the enquiry form to a backend (optional).** The current form opens the visitor's email client through a `mailto:` link. To collect enquiries directly, replace that submit handler in `script.js` with a request to a form service such as Formspree, Basin or your own API.

3. **Add a privacy page** if required, then link it from the footer.

4. **Update the social sharing metadata** in `<head>` if you add an Open Graph image.

## Colours

The palette is defined at the top of `styles.css` in `:root`. Key colours:

- Cream background: `#FAF6EE`
- Emerald green: `#0B6E5B`
- Warm yellow: `#FFE9A8`
- Coral accent: `#E95F42`
- Soft mint, peach, lavender and blue service cards

## Fonts

The site uses Fraunces and DM Sans, loaded from Google Fonts with local serif/sans-serif fallbacks.

## Files

- `index.html` — content and page structure
- `styles.css` — all styling and responsive layouts
- `script.js` — navigation, service popups, FAQ, form validation and animations
- `assets/favicon.svg` — site icon
