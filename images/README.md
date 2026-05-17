# My Portfolio

A personal portfolio website built with plain HTML, CSS, and JavaScript.

## Folder structure

```
my-portfolio/
  index.html        ← page structure
  css/
    style.css       ← all styling
  js/
    main.js         ← all interactivity
  images/
    profile.jpg     ← add your photo here
```

## How to run locally

1. Open the folder in VS Code
2. Right-click `index.html` → Open with Live Server
3. Your site opens at http://127.0.0.1:5500

## How to personalise

- Replace "Alex Rivera" with your name (Ctrl+H to find & replace)
- Add your photo to `images/` and update the avatar block in index.html
- Swap the project cards with your real work
- Update email, GitHub, and LinkedIn links in the Contact section

## How to add a contact form

1. Sign up at https://formspree.io
2. Create a form and copy your form code (e.g. `abc123`)
3. In main.js, uncomment the contact form section
4. Replace `YOUR_CODE_HERE` with your Formspree code

## How to deploy

Drag the entire folder onto https://app.netlify.com/drop
Your site is live instantly at a free URL.

To connect to GitHub for auto-deploy:
  git init
  git add .
  git commit -m "Initial commit"
  git remote add origin https://github.com/yourusername/yourusername.github.io.git
  git push -u origin main
