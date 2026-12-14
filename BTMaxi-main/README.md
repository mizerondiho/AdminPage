# BT Maxi Cleaning and Maintenance

A standalone, responsive quote-inquiry website for BT Maxi Cleaning and Maintenance.

## Update business information

Edit `config.js`. The `SITE` object contains the business details, colours, fonts, links, services, about content, availability note and quote form.

## Configure quote submissions

1. Create a Formspree form for BT Maxi.
2. Configure the recipient email inside Formspree.
3. Copy the unique endpoint.
4. Set `SITE.forms.quote.endpoint` in `config.js`.

The form fields, labels, options, required status, prefilled values, provider, success message and error message are configurable in `config.js`.

The form currently uses a display/demo submission mode because no Formspree endpoint is configured. It validates the fields and shows the success state without sending data externally.

## Run locally

From the repository root:

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Open `http://localhost:4173/BTMaxi-main/`.

## Photography

Stock photographs are stored locally in `images/`. Replace them with genuine BT Maxi photographs when available. Do not present stock photos as actual staff or property work.
