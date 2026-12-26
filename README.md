# Black Unicorn BK

Plain HTML, CSS and JavaScript. No build step. The website is everything in `public/`.

To look at it on your computer, open `public/index.html` in a browser.

## Change the shop

Edit `public/js/shop.js`. It holds the two prices, sizes, photos of past work and email.

To add a photo, put it in `public/media/` and add a line to `works` with its path, its width and height in pixels, where it hangs, and a short title. The title is what you see in an order when someone picks that photo as inspiration.

The big photo at the top is the one with `place: "main"`. On phones people swipe across it.

The About page is `public/about.html`. Change the words right in that file.

## Put it on GitHub

1. Make an empty repo on GitHub called `blackunicornbk`.
2. Open this folder in VS Code and run this in the terminal:

```
git init
git add .
git commit -m "First version of the site"
git branch -M main
git remote add origin https://github.com/sumayiamoore/blackunicornbk.git
git push -u origin main
```

## Put it on Cloudflare

Connect the repo in the Cloudflare dashboard, under Workers & Pages.

- If it asks for a **deploy command**, keep `npx wrangler deploy`. Leave the build command empty.
- If it asks for a **build output directory** (Pages), enter `public`. Leave the build command empty.

After that, every push updates the site. Add `blackunicornbk.com` under the project's custom domains.

## Get pre-orders in a Google Sheet

1. Make a new Google Sheet. Go to Extensions, then Apps Script.
2. Delete what is there and paste in `google-sheet/Code.gs`. New order emails go to the Google account you set this up with.
3. Click Deploy, New deployment, and choose Web app.
4. Set "Execute as" to **Me** and "Who has access" to **Anyone**. Deploy and allow access.
5. Copy the web app link (it ends in `/exec`) into `orderLink` in `shop.js`, and push.
6. Send yourself a test order.

If you change `Code.gs` later, use Deploy, Manage deployments, edit, New version. That keeps the same link.
