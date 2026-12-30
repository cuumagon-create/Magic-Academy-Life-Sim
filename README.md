# Magic Academy Life Sim

A portrait-first magical academy life simulation prototype.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Prototype features
- Portrait-first responsive game screen for mobile and desktop
- Original academy cutaway illustration with animated student sprites
- In-session day/night clock
- Student profile and basic progression stats
- Training, studying, resting, and practice-duel actions
- Campus facility navigation

The project uses original academy-themed visuals and code. It takes broad structural inspiration from classic portrait life-simulation games; it does not include their proprietary art or code.


## Automated build and deployment

Every push to `main` and every pull request targeting `main` runs the production build through GitHub Actions.

### Cloudflare Pages setup

1. In Cloudflare, create a **Pages** project named `magic-academy-life-sim`.
2. In GitHub, open **Settings → Secrets and variables → Actions** for this repository.
3. Add these repository secrets:
   - `CLOUDFLARE_API_TOKEN`: an API token with Cloudflare Pages edit permission for the account.
   - `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID.
4. Push to `main`, or manually run **Deploy Magic Academy Life Sim to Cloudflare Pages** from the Actions tab.

The deployment workflow builds `dist/` and publishes it to the `main` branch deployment on Cloudflare Pages. Once both repository secrets are configured, every push to `main` automatically starts a fresh Cloudflare Pages deployment. If either secret is missing, the workflow still builds the app but skips deployment and reports what is missing.

### Build locally

```bash
npm install
npm run build
npm run preview
```

The production output is generated in `dist/`.
