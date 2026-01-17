# Adarsh Tiwari - Product Portfolio

Minimalist, performance-oriented portfolio website for Adarsh Tiwari.
Built with pure HTML/CSS/JS. No build steps required.

## Structure

```
/
├── index.html          # Landing page
├── styles.css          # Global styles & variables
├── data.js             # Content structured as JSON
├── case-studies/       # Detailed project pages
│   ├── magicpin-vouchers.html
│   ├── magicpin-reliability.html
│   └── zomato-resurrection.html
├── assets/             # Images/Icons
└── resume/             # Resume PDF location
```

## Local Development

1. Open `index.html` in your browser.
2. OR run a simple local server:
   ```bash
   python3 -m http.server
   ```

## Deployment to GitHub Pages (Free)

1.  **Initialize Git**:
    Open a terminal in this folder and run:
    ```bash
    git init
    git add .
    git commit -m "Initial portfolio commit"
    ```

2.  **Create Repository**:
    - Go to [GitHub.com/new](https://github.new)
    - Create a new public repository (e.g., `my-portfolio`)
    - **Do NOT** initialize with README/license (keep it empty).

3.  **Push Code**:
    Copy the commands shown on GitHub under "…or push an existing repository from the command line" and run them. They look like:
    ```bash
    git branch -M main
    git remote add origin https://github.com/<your-username>/<repo-name>.git
    git push -u origin main
    ```

4.  **Activate Pages**:
    - Go to your Repository **Settings** > **Pages**
    - Under **Source**, select `Deploy from a branch`
    - Select Branch: `main` / Folder: `/(root)`
    - Click **Save**

5.  **Done!**
    Your site will be live at: `https://<your-username>.github.io/<repo-name>/`
    *(Note: It may take 1-2 minutes to update)*

## Configuration

This site is now essentially a CMS driven by `data.js`.
- **Edit Content**: Open `data.js` to change text, add projects, or update skills.
- **Add Images**: Drop files into `assets/` and reference them in `data.js`.
- **Resume**: Update `resume/Adarsh_Tiwari.pdf`.
