# Joey Bulger IV — personal website

Upload the CONTENTS of this folder to the root of your GitHub repository (not the enclosing folder). In Settings > Pages select Deploy from a branch, main, /(root). The CNAME file specifies joeybulger.com; confirm the custom domain in Pages settings and check your existing DNS against GitHub's current instructions. Enable HTTPS when available.

## Assets
Upload your PDF to assets/documents/resume.pdf. If you want old links to work, also upload a copy at the repository root named JosephBulger Resume CIV.pdf.
Upload WebP photographs to assets/images/hero.webp and assets/images/career.webp. A previously supplied shipboard sunset is included provisionally as career.webp. Replace if needed or if publication rights are uncertain.
Portrait filenames: ceo.webp, engineer.webp, janitor.webp, it.webp, accountant.webp, chef.webp. Missing portraits display a monogram. Use consistent 4:5 portraits. The hero uses a CSS graphic until a photo is supplied.
Edit index.html to add personal contact links and refine biography. No personal email or phone was invented. The game is intentionally rigged and runs locally in the browser. No analytics or external dependencies.

Preview locally: run `python -m http.server 8000` in this folder, then visit http://localhost:8000. The resume download requires a served PDF.
