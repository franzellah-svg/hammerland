# Hammerland by kminiaturepainting

Commission website for miniature painting.

- `site/` – the website (plain HTML/CSS/JS, no build step)
- `site/config.js` – **the only file to edit day to day**: slots, prices, shipping, portfolio
- `site/img/` – portfolio photos
- `netlify.toml` – tells Netlify to publish the `site` folder
- `preview.ps1` – local preview: `powershell -ExecutionPolicy Bypass -File preview.ps1`, then open http://localhost:8080

## Updating the site
Edit `site/config.js` (or add photos to `site/img/`), commit and push to GitHub:
Netlify republishes automatically within a minute.

Commission requests arrive in Netlify → *Forms* (enable email notifications there).
