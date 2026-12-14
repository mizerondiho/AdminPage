# Elegance Goldsmith

Independent Edmonton fine-jewellery atelier website built as a standalone H-Webs child site.

## Files

- `index.html` — semantic page structure
- `config.js` — business content, services, imagery and inquiry configuration
- `script.js` — configuration-driven rendering and form submission
- `styles.css` — editorial, responsive atelier presentation

## Configuration

Update `config.js` for business details, service categories and form fields.
No operating hours are displayed.

## Form Submission

The form is configured to POST to `/api/forms/submit` and expects the server
to use the `ELEGANCE_GOLDSMITH_EMAIL` environment variable. The frontend never
contains or exposes the recipient email or provider credentials.

The deployment backend must validate required fields, reject the honeypot
submission, apply spam/rate-limiting controls and safely process optional image
uploads. No message data or recipient credentials are stored in the frontend.
