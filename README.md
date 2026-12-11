# joaombmcoelho.github.io

Astro (static) + vanilla CSS. Deploys to GitHub Pages via `.github/workflows/deploy.yml`
(Settings → Pages → Source: GitHub Actions).

    npm install && npm run dev      # local
    npm run build                   # → dist/

## Add a project / article
Create `src/content/projects/my-thing.md`:

    ---
    title: My thing
    description: One line shown in the list.
    kind: Personal            # Coursework | Personal
    status: finished          # ongoing | finished
    stack: [Rust, CLI]
    repo: https://github.com/...   # optional
    order: 7
    ---
    ## intro
    Text in Markdown.

    ![alt](../../assets/projects/shot.png)
    *Caption goes on the next line*

    <div class="pair">

    ![left](../../assets/projects/a.png)

    ![right](../../assets/projects/b.png)

    </div>

Put images in `src/assets/projects/`. Click an image to zoom. `draft: true` hides a page.

## Motion
All timings are CSS variables at the top of `src/styles/global.css`
(`--d-reveal`, `--d-out`, `--stagger`, `--blur`). Page transitions use cross-document
View Transitions (Chrome/Safari; other browsers navigate instantly). `prefers-reduced-motion` disables everything.

## CV PDF
`public/cv/joao-coelho-cv-en.pdf` is static. Replace it, or print the /cv/ page (print styles included).
