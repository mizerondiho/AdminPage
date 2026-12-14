# Crew Cuts

A standalone, responsive barbershop website for Crew Cuts in Edmonton.

## Update business information

Edit `config.js`. The `SITE` object contains:

- Business name, tagline, phone number, address and opening hours
- Google Maps and directions links
- Theme colours and Google Fonts
- Hero text and image
- Four configured service cards
- About section text and image

## Photography

Photographs are stored locally in `images/`. Replace the stock images with genuine Crew Cuts photographs when available. Do not present stock photos as actual staff or premises.

## Run locally

From the repository root:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173/CrewCuts-main/`.
