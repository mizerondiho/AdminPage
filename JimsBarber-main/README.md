# Jim's Barber Shop & Hair Styling

A standalone, responsive neighborhood barbershop website.

## Update business information

Edit `config.js`. It contains the business details, hours, theme, fonts, photography, services, about copy and booking form configuration.

## Configure booking submissions

The form supports Formspree. Create a form, copy its unique endpoint and set `SITE.forms.booking.endpoint` in `config.js`.

Until an endpoint is configured, the form uses demo submission behavior for display and testing. It never sends customer data externally.

## Confirm before publication

Verify opening hours, the exact listed services and whether the shop has multiple barbers before treating any optional barber field or hours as confirmed.

## Run locally

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173/JimsBarber-main/`.
