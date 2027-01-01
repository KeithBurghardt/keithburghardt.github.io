# Burghardt Lab

This is a static website for Keith Burghardt at the University of North Carolina at Charlotte. It works locally and on GitHub Pages, including at a project URL such as `https://your-account.github.io/your-repository/`. All images, fonts, styles, scripts, and the PDF are local. Internet access is needed only for external links.

## Preview

Extract the entire archive, then open `index.html` in a browser. The website needs no package installation or build command. JavaScript enables the page switcher, mobile menu, clipboard action, and publication filters. With scripting off, all nine sections are readable in sequence.

## Publish on GitHub Pages

1. Create a GitHub repository or open an existing site repository. A repository named `your-account.github.io` serves your account homepage. Other names give you a project URL.
2. Upload the extracted contents to the top level of your publishing branch. Place `index.html`, `Keith-Burghardt-CV.pdf`, and `assets/` side by side. Keep the folder structure and letter case. Include the empty `.nojekyll` file if your uploader shows it. Do not upload the ZIP itself as the website.
3. Commit the files. In **Settings → Pages**, under **Build and deployment**, pick **Deploy from a branch**. Select your branch (usually `main`) and **/(root)**. Save.
4. Open the address shown in Pages when deployment finishes. Try the Publications search and download the CV once to confirm the site is complete.

[GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Make changes

- **Text and links** live in `index.html`. Each section begins with an uppercase HTML comment. The address fragments, such as `#people` and `#datasets`, work as direct links.
- **People** are grouped by the most recent joint publication, preprint, or documented project. The 2026 project entries draw on research described as ongoing in the December 2026 CV and the [January 2026 CV](https://www.kburg.co/files/cv_2026-01-15.pdf). Other completed projects with no date are under Undated. A joint publication can follow the advising period. Move a researcher's entire list item when the year changes.
- **Publications** use one article per entry, grouped by year. Copy an article, give it a unique ID, and edit the title, link, authors, venue, year, and type. The three type values are `Journal`, `Conference or workshop`, and `Book chapter`. For a new year, copy the year section and add the year to the year selector. Filter counts update automatically. When the 2027 chapter appears, remove its forthcoming label. The publication list follows the CV with title, author, year, and DOI details checked against publication records where available.
- **Contact information** appears in the About, Media, Contact, and footer sections. The website uses [the faculty directory](https://sds.charlotte.edu/keith-burghardt/) for email and office information. The PDF is a direct conversion of the supplied CV and retains its original contact details. To update it, replace `Keith-Burghardt-CV.pdf` while keeping the filename.
- **Visuals** are in `assets/`. The [portrait](https://www.kburg.co/images/new-icon.jpg) is from the [Burghardt Lab website](https://www.kburg.co/). The network drawing represents illustrative communities. It contains no research participants or empirical data. Site colors and typography are defined in `assets/site.css`. The local DM Sans and Source Serif 4 font licenses are in `assets/fonts/`.
- **Behavior** is in `assets/site.js`. The site has no analytics, cookies, database, API keys, or form submissions. The bibliography and contact information are updated by hand.

This folder is the editable version. If you also have the standalone HTML copy, it works independently. Edits here will not automatically change that copy.
