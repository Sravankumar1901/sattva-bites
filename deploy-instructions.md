# Deployment Instructions for Sattva Bites

Your app is now ready for deployment! Here are the easiest free hosting options:

## Option 1: Vercel (Recommended - Easiest)

1. Go to https://vercel.com
2. Sign up with GitHub/GitLab/Bitbucket
3. Click "Add New Project"
4. Import your repository or upload the `sattva-bites-web` folder
5. Vercel will auto-detect Vite configuration
6. Click "Deploy"
7. Your site will be live in ~1 minute!

## Option 2: Netlify

1. Go to https://netlify.com
2. Sign up for free
3. Drag and drop the `dist` folder to the deployment area
   OR
   Connect your GitHub repo and it will auto-deploy
4. Your site will be live immediately!

## Option 3: GitHub Pages

1. Create a new GitHub repository
2. Push your code to the repository
3. Install gh-pages: `npm install --save-dev gh-pages`
4. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
5. Run: `npm run deploy`
6. Enable GitHub Pages in repository settings
7. Your site will be at: https://yourusername.github.io/repository-name

## Option 4: Surge.sh (Command Line)

1. Install surge: `npm install -g surge`
2. Run: `cd dist && surge`
3. Follow prompts to create account
4. Choose a domain or use suggested one
5. Your site will be live immediately!

## Option 5: Render

1. Go to https://render.com
2. Sign up for free
3. Create new "Static Site"
4. Connect your GitHub repository
5. Set build command: `npm run build`
6. Set publish directory: `dist`
7. Deploy!

## Important Notes:
- The `dist` folder contains your built production files
- Configuration files are already created:
  - `vercel.json` for Vercel
  - `netlify.toml` for Netlify
- All these services are FREE for static sites
- You can use custom domains on all platforms

## Quick Local Preview:
To preview the production build locally:
```bash
cd sattva-bites-web
npm run preview
```

Choose any platform above - they're all excellent for static sites!