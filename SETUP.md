# Setup and editing notes

## Look at the site on your computer

Open `public/index.html` in a browser.

## Make changes

- **Prices, sizes and photos:** edit `public/js/shop.js`.
- **About us page:** edit the words in `public/about.html`.
- **New gallery photo:** put it in `public/media/`, then add a line to `works` in `shop.js` with its path, width and height in pixels, where it hangs, and a short title. The title is what you see in an order when someone picks that photo.
- **Big photo at the top:** it's the one with `place: "main"`.

Then send the changes live:

```
git add .
git commit -m "What I changed"
git push
```

## Hosting on Cloudflare

Connect this repo under Workers & Pages. Leave the build command empty and keep `npx wrangler deploy` as the deploy command. The project name has to match `name` in `wrangler.jsonc`.

## Get pre-orders in a Google Sheet

1. Make a new Google Sheet. Go to Extensions, then Apps Script.
2. Delete what is there and paste in `google-sheet/Code.gs`. New order emails go to the Google account you set this up with.
3. Click Deploy, New deployment, and choose Web app.
4. Set "Execute as" to **Me** and "Who has access" to **Anyone**. Deploy and allow access.
5. Copy the web app link (it ends in `/exec`) into `orderLink` in `shop.js`, and push.
6. Send yourself a test order.

If you change `Code.gs` later, use Deploy, Manage deployments, edit, New version. That keeps the same link.
