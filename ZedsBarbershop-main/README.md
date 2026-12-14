# Zed's Barbershop

A standalone urban-editorial barbershop website for Zed's Barbershop in Edmonton.

## Update business information

Edit `config.js`. It contains business information, published-hours data, theme colours, fonts, image paths, service entries, about copy and booking form configuration.

## Booking form

The form supports Formspree. Set `SITE.forms.booking.endpoint` to a unique Formspree endpoint to enable real submissions. Without an endpoint, the form uses display/demo submission behavior and does not send data externally.

## Hours and services

Published hours vary by directory. Confirm hours and the complete service menu with the owner before publication.

## Run locally

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173/ZedsBarbershop-main/`.
