# Joey Bulger IV — personal website

Upload the CONTENTS of this folder to the root of your GitHub repository (not the enclosing folder). In Settings > Pages select Deploy from a branch, main, /(root). The CNAME file specifies joeybulger.com; confirm the custom domain in Pages settings and check your existing DNS against GitHub's current instructions. Enable HTTPS when available.

## Assets
Upload your PDF to assets/documents/resume.pdf. If you want old links to work, also upload a copy at the repository root named JosephBulger Resume CIV.pdf.
Upload WebP photographs to assets/images/hero.webp and assets/images/career.webp. A previously supplied shipboard sunset is included provisionally as career.webp. Replace if needed or if publication rights are uncertain.
Portrait filenames: ceo.webp, engineer.webp, janitor.webp, it.webp, accountant.webp, chef.webp. Missing portraits display a monogram. Use consistent 4:5 portraits. The hero uses a CSS graphic until a photo is supplied.
Edit index.html to add personal contact links and refine biography. No personal email or phone was invented. The game is intentionally rigged and runs locally in the browser. No analytics or external dependencies.

Preview locally: run `python -m http.server 8000` in this folder, then visit http://localhost:8000. The resume download requires a served PDF.

## Version 2
Upload all files to the repository root, replacing existing files. Preserve any photos you have already uploaded. Main headshot: assets/images/personal.webp. Occupational portraits retain their original filenames. Edit index.html for page copy, script.js for titles, battleship.js for simulation cost and messages. The supplied résumé is included unchanged, including personal contact and clearance information; review before publishing. The legacy résumé filename is also retained. The game now opens inline. Store is a placeholder.

V3: store.html is a separate page. Edit index.html for contact details and location; battleship.js for unit cost and ticker duration (2200 milliseconds); script.js for text scramble duration (850 milliseconds). The resume PDF is unchanged from V2; review personal information before publishing.
