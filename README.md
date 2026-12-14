# Satyam Kumar — Portfolio

A responsive, dependency-free portfolio website written in HTML, CSS, and vanilla JavaScript. The content, metrics, links, research experience, and education come from Satyam Kumar's supplied resume. Project illustrations are conceptual architecture/workflow visualizations, not product screenshots.

## Project structure

```
public/
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── favicon.svg
    └── Satyam_Kumar_Resume.pdf
render.yaml           # Optional Render Blueprint
Dockerfile            # Nginx static hosting
compose.yaml          # Docker Compose configuration for OCI
README.md
```

No npm dependencies, backend, database, API keys, or compilation are required.

## Run locally

Extract the ZIP and open the `satyam-portfolio` folder. You can open `public/index.html` directly in your browser, or use Python's built-in development server:

```bash
python3 -m http.server 8000 --directory public
```

On Windows, if your executable is named `python` rather than `python3`, use:

```powershell
python -m http.server 8000 --directory public
```

Open http://localhost:8000. Serving over localhost also enables the browser clipboard API used by the copy-email button.

## Deploy to Render (recommended for simple static hosting)

1. Create a GitHub repository and push the contents of this project folder.
2. In the [Render Dashboard](https://dashboard.render.com/), choose **New → Static Site**.
3. Connect the repository and select the correct branch (for example, `main`).
4. Use these deployment settings:

| Field | Value |
| --- | --- |
| Service type | Static Site |
| Root directory | Leave blank if the project is at the repository root |
| Build command | `echo "No build required"` |
| Publish directory | `public` |

5. Deploy. Render will provide the public site URL. Alternatively, the included `render.yaml` supports deployment through a Blueprint.

Documentation: [Render Static Sites](https://render.com/docs/static-sites) and [first deployment](https://render.com/docs/your-first-deploy).

## Deploy to an Oracle Cloud Infrastructure (OCI) VM

The source is architecture-independent: the included Nginx Docker image serves the static files. Assuming your OCI Linux VM already has Docker and Docker Compose installed, clone your repository or copy the extracted folder to it.

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
docker compose up -d --build
docker compose ps
curl -I http://localhost:8080
```

### Option A — Use Caddy on your existing OCI VM

If you already have Caddy serving another site (such as LexRAG), you can use a separate hostname for the portfolio and add another site block to your existing Caddy configuration. Do not replace your existing LexRAG site block.

1. Create a DNS A record for your portfolio hostname pointing to your OCI VM's public IP.
2. To keep the portfolio container accessible only from the host, start Compose using:

   ```bash
   PORTFOLIO_PORT=127.0.0.1:8080 docker compose up -d --build
   ```

3. Add the following block to the existing host-based Caddyfile, replacing the example hostname with your actual DNS name:

   ```caddyfile
   portfolio.example.com {
       reverse_proxy 127.0.0.1:8080
   }
   ```

4. Validate and reload your Caddy configuration using your installation's service management (for a standard system service, `sudo caddy validate --config /etc/caddy/Caddyfile` then `sudo systemctl reload caddy`).
5. Ensure OCI networking rules and your VM firewall allow public HTTP (80) and HTTPS (443). The portfolio's internal port 8080 does not need to be publicly accessible.

If Caddy is itself containerized, use a shared Docker network and proxy to the portfolio container's internal port 80 instead of 127.0.0.1:8080. Exact commands depend on your existing Compose/network setup.

### Option B — Serve the portfolio directly on a dedicated VM

If no other application is using port 80, run:

```bash
PORTFOLIO_PORT=80 docker compose up -d --build
```

Allow inbound TCP port 80 in your OCI security list or network security group and host firewall. Then visit `http://YOUR_PUBLIC_IP`. This is HTTP only; for production, prefer a domain with HTTPS via Caddy or another TLS-enabled reverse proxy.

### Update the site

After pushing edits to GitHub, run on your VM:

```bash
git pull
docker compose up -d --build
```

If you selected a different port or loopback binding, repeat the same `PORTFOLIO_PORT` setting when rebuilding, or save it in a local (git-ignored) `.env` file.

## Edit the content

- Edit `public/index.html` for content, project links, contact details, and SEO metadata.
- Edit `public/styles.css` for the layout, colors, and responsive breakpoints.
- Edit `public/script.js` for mobile navigation, scroll highlighting, and copying the email address.
- Replace `public/assets/Satyam_Kumar_Resume.pdf` when your resume changes.

**Privacy before publishing:** the downloadable PDF is the original supplied resume and contains your phone number as well as your email. The visible website lists email and profile links, not your phone number. If you do not want your phone publicly downloadable, replace that PDF with a public-facing copy before deployment.

All external project and certificate links use the URLs embedded in your resume.
