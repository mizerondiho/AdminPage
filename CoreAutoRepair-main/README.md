# Core Auto Repair

Independent Edmonton automotive repair website built as a standalone child site.

## Files

- `index.html` — semantic page structure
- `config.js` — business content, theme, navigation, services and form configuration
- `script.js` — configuration-driven rendering and form submission
- `styles.css` — responsive desktop, tablet and mobile styles
- `images/` — replaceable workshop and vehicle images
- `assets/images/core-auto-repair-logo.png` — reserved supplied-logo slot

## Configuration

Update `config.js` for business details, service categories and form fields.
Unconfirmed business hours and email configuration remain unpublished or configurable.

## Form Submission

The form is configured to POST to `/api/forms/submit` and expects the server
to use the `CORE_AUTO_REPAIR_EMAIL` environment variable. The frontend never
contains or exposes the recipient email or provider credentials.
