# $LOAF — BreadCat Meme Coin Website

A fast, zero-dependency, static meme coin landing page built for instant deployment on **GitHub + Vercel**.

## Quick Customization

Open `script.js` and edit `COIN_CONFIG`:
- `name` / `ticker`
- `contractAddress`
- `links` (`buy`, `chart`, `twitter`, `telegram`)

## Deploy to Vercel via GitHub

1. Initialize a Git repo and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial $LOAF meme coin site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, select your GitHub repository, leave Framework Preset as **Other**, and click **Deploy**.
