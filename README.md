# Just Good Sites

A static multi-page website built with HTML, CSS, and vanilla JavaScript. No build step or framework is required.

## Pages
- `index.html` — Home
- `work.html` — Three clearly labeled concept projects
- `services.html` — Services and project types
- `about.html` — Studio introduction
- `contact.html` — Contact form that prepares an email draft in the visitor's email app

## Preview locally
Open `index.html` in a browser. For a more reliable local preview, use the Live Server extension in Visual Studio Code.

## Project structure
- `css/` — Main and responsive stylesheets
- `js/` — Mobile navigation, portfolio carousel, and contact form behavior
- `assets/images/` — Place optimized images here

## Before publishing
1. Confirm that `hbiffepivetta@gmail.com` is the public contact email you want to use.
2. Replace the CSS website-preview placeholders with real project screenshots or suitable licensed images.
3. Confirm the final domain. Canonical URLs, Open Graph URL/image, and `sitemap.xml` should be added only after the domain is connected.
4. The contact form currently opens a prefilled email draft; it does not submit to a server or store inquiries. For a form that submits directly from the website, connect a form service or Cloudflare Worker before launch.
5. Review all copy and the concept projects before presenting the site to prospective clients.

## Deploy to Cloudflare Pages
Connect the GitHub repository to Cloudflare Pages. Use no framework preset, build command `exit 0`, and build output directory `/` (or `.` if the dashboard accepts it). The project is static and has no build output folder.
