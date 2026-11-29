# RATUL ULTRA ENCODER BOT — Complete Starter

Telegram bot: @ratul_obfuscation_webbot

## Structure
- `public/index.html` — Telegram Mini App launcher
- `netlify/functions/bot.js` — Telegram webhook function
- `netlify/functions/setup.js` — one-time secure setup endpoint (works from a phone browser)
- `scripts/set-webhook.mjs` — sets webhook, menu button and commands
- `netlify.toml` — Netlify publish and functions configuration

## Netlify deploy settings
- Base directory: blank
- Build command: blank
- Publish directory: `public`
- Functions directory: `netlify/functions`

The `netlify.toml` file contains these settings. Netlify documents that functions live in a separate functions directory and are served at `/.netlify/functions/<function-name>` by default.

## Netlify environment variables
Add these in Project configuration → Environment variables:
- `BOT_TOKEN` — token from BotFather
- `WEBHOOK_SECRET` — random 32–64 character secret; use only letters, numbers, `_` and `-`
- `SETUP_KEY` — another long random secret used only once to protect the setup URL
- `WEB_APP_URL` — deployed Netlify HTTPS URL
- `WEBSITE_URL` — `https://ratul-encoder-pro-layer-v3.netlify.app/`
- `COMMUNITY_URL` — `https://t.me/BDT_SP_COMMUNITY`
- `DEVELOPER_URL` — `https://t.me/ARAFAT_RATUL_99`
- `SUPPORT_URL` — `https://t.me/BDT_SP_COMMUNITY`

After changing environment variables, redeploy the site.

## Configure Telegram webhook (phone-friendly method)
After deploying and adding all environment variables, open this URL in your browser once (replace the placeholders):

`https://YOUR-NETLIFY-SITE.netlify.app/.netlify/functions/setup?key=YOUR_SETUP_KEY`

If successful, it returns JSON with `ok: true`. Then remove `SETUP_KEY` from Netlify environment variables and redeploy. Do not share the setup URL; it contains your private setup key.

Alternative method using Node.js from a trusted computer:
```bash
BOT_TOKEN="YOUR_TOKEN" WEBHOOK_SECRET="YOUR_SECRET" SITE_URL="https://YOUR-NETLIFY-SITE.netlify.app" npm run set-webhook
```
Do not paste your real token into GitHub, screenshots, or public messages.

## Test
1. Open https://t.me/ratul_obfuscation_webbot
2. Send `/start`
3. Tap OPEN ENCODER MINI APP
4. Test each button.

This is a launcher for the existing encoder website. It does not rewrite the encoder, create accounts, or process payments. Change the developer/support links if needed.
