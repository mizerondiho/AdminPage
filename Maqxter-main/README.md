# Maqxter Barbershop

A standalone, responsive neighborhood barbershop website.

## Update business information

Edit `config.js`. It contains the business details, hours, theme, typography, photography, services, customer-return points and booking form settings.

## Configure booking submissions

Create a Formspree form and set `SITE.forms.booking.endpoint` to its unique endpoint. Until configured, the form uses a demo confirmation and does not send customer data externally.

## Before publishing

Verify published hours and the current service menu with the owner.

## Run locally

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173/Maqxter-main/`.
