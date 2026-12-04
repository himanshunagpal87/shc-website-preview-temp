# How to change the logo, colours, fonts and photos

Everything that looks like "the brand" lives in the `brand/` folder. You never edit a page, a CSS file or an article to change it. Until you say a thing is `final`, the site treats it as a placeholder.

## What you need

- This folder on a PC with Node and the image tool installed (`C:\shc-web-tools`). If `node tools/brand.mjs status` says "sharp not found", ask the web helper to run `npm i sharp` in `C:\shc-web-tools`.
- The new files: logo SVGs, photos, font files.

## Steps

1. **Logo.** Replace the three files in `brand/logo/` keeping the same names: `logo.svg` (full logo, for light backgrounds), `logo-reversed.svg` (for dark backgrounds), `mark.svg` (the symbol alone, used for the browser tab and phone icon). SVG only. Hex colours inside a logo are fine: a logo keeps its own colours.
2. **Photos.** Put one photo per place in `brand/photos/`, named exactly like the slot, for example `clinic-exercise-room.jpg` (list and what to shoot: PHOTO-SHOT-LIST.md). Any shape or size from 1600 px wide is fine; the website crops to the right frame automatically around the focus point. A slot with no photo shows its drawing or nothing: it never breaks a page.
3. **Colours and fonts.** Open `brand/brand.json` in a text editor.
   - `colors`: change the `#rrggbb` values (navy is the main dark colour, green the buttons, gold the thin accents).
   - `fonts`: put new `.woff2` files in `brand/fonts/` and change the names under `fonts`.
   - `themeColor`: the phone browser bar colour; usually the same as navy.
   - `slots`: for each photo you can change `alt` (a plain-words description for blind visitors), `focus` (where the crop centres: `50% 30%` = centred, a bit above middle), `ratio` (frame shape, for example `4/5`) and `status` (`placeholder`, `interim` or `final`).
   - When a thing is truly approved, change its `status` from `placeholder` to `final` (logo: `logo.status`). `interim` means a stand-in photo that is good enough to show for now (today: the cropped `dr-sonal-portrait`).
4. **Run one command** from the repository folder: `node tools/brand.mjs apply`
   It checks the file, rejects colours that are hard to read, makes all the image sizes, the browser-tab icons, the logo files and the link-preview pictures for every page, and rebuilds the style file.
5. **Look at it.** Make a preview with the staging script and open `/styleguide.html` (section "Brand slots") and the home page on a phone-width window. `node tools/brand.mjs status` lists every slot as placeholder or final and shows missing files.
6. **Ask for the go-ahead** before anything goes live. The new files are saved with the next release; nothing changes on the public site until then.

## Good to know

- If `apply` stops with a message, it changed nothing important: fix the named item and run it again.
- Do not edit `css/brand.css` or anything in `brand/out/` or `assets/og/` by hand: they are rewritten every time.
- The link-preview pictures (WhatsApp, Facebook) use `brand/og-template.svg`, the logo and your colours. Edit the template only to change the layout.
- Web clips (`assets/video/`) are not on any page until Dr. Sonal approves each one.
- Real clinic photos, patient faces and staff faces need written consent (see PHOTO-SHOT-LIST.md).
- Old preview pictures may stay in WhatsApp for a few days: that is WhatsApp's cache, not the site.
