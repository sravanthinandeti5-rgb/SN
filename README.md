# Sravanthi Nandeti: Portfolio

## Content schema (`data/portfolio.json`)
Empty values (`""` or `[]`) hide that item.

| Key | Contents |
|---|---|
| lastUpdated, accent | date shown in footer; accent colour |
| identity | name, initials, role, valueProposition, openToOpportunities, location, photo |
| contact | email, github, linkedin, resume, other [{label,url}], formspreeEndpoint |
| highlights | list of short true statements |
| about | paragraphs[], problemSolving, interests[], aspiration |
| skills | [{category, items[]}] |
| projects | [{title, domain, problem, solution, features[], stack[], evaluation, screenshot, liveDemo, github, caseStudy, contribution, limitations}] |
| capstone | name, targetUsers, problem, architecture[], deployment, evaluation, liveUrl, github, video, contribution, limitations (shown once `name` is filled) |
| training | [{title, date, description}] |
| education | [{degree, institution, year, score}] |
| certifications | [{name, issuer, year, link}] |
| achievements, blog | strings; [{title,url}] |

## Edit
Change `data/portfolio.json`. Put screenshots in `assets/` and write paths like `assets/project1.png`.
The page title and preview tags in `index.html` are fixed text for search engines and link previews. Edit them if your name or role changes.

## Run locally
`python -m http.server 8000`, then open http://localhost:8000 (double-clicking index.html will not load the data).

## Deploy (GitHub Pages)
1. Create a public repo named `sravanthinandeti5-rgb.github.io`.
2. Upload the contents of this folder (keep the folders; include `.nojekyll`) and commit to `main`.
3. Settings → Pages → Deploy from a branch → `main` / root → Save.
4. Wait a few minutes, then open https://sravanthinandeti5-rgb.github.io

## Self-check before submitting
- [ ] GitHub, LinkedIn, email and résumé links open correctly on the live site
- [ ] All content is true and you can explain it in an interview
- [ ] Empty sections (capstone, blog) are hidden
- [ ] Résumé button appears in the top bar and hero
- [ ] Mobile view and dark mode look right
- [ ] No API keys or private data in the repo
