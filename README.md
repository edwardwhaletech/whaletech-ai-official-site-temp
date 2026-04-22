# Whaletech AI Official Site

This repository deploys the `site/` directory to the existing Cloudflare Worker `whaletech-ai`.

## Local development

```bash
npm install
npm run check
npm run dev
```

## Production deployment

Push to `main` and GitHub Actions will deploy automatically.

Required GitHub repository configuration:

- Secret: `CLOUDFLARE_API_TOKEN`
- Variable: `CLOUDFLARE_ACCOUNT_ID`

The production domain routing stays on the existing Cloudflare Worker routes for:

- `whaletech.ai/*`
- `www.whaletech.ai/*`

Future subpages can be added by committing files under `site/`, for example:

- `site/career/index.html`
- `site/investor/index.html`
- `site/partner/index.html`
- `site/research/index.html`
