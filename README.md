# Satyam Kumar — Portfolio

A responsive, dependency-free portfolio website written in HTML, CSS, and vanilla JavaScript.

## Live demo

Portfolio is live at [satyam-kumar-portfolio-24uf.onrender.com](https://satyam-kumar-portfolio-24uf.onrender.com/).

## Project structure

```
public/
├── index.html
├── styles.css
├── script.js
└── assets/
    ├── favicon.svg
    └── Satyam_Kumar_Resume.pdf
render.yaml           # Render Blueprint
Dockerfile            # Nginx static hosting
compose.yaml          # Docker Compose configuration for OCI
README.md
```

## Run locally

```bash
python3 -m http.server 8000 --directory public
```

```powershell
python -m http.server 8000 --directory public
```

Open http://localhost:8000.

## Deploy to Render 

1. Create a GitHub repository and push the contents of this project folder.
2. In the [Render Dashboard](https://dashboard.render.com/), choose **New → Static Site**.
3. Connect the repository and select the branch .
4. Use these deployment settings:

| Field | Value |
| --- | --- |
| Service type | Static Site |
| Root directory | Leave blank if the project is at the repository root |
| Build command | `echo "No build required"` |
| Publish directory | `public` |

5. Deploy. Render will provide the public site URL. Alternatively, the included `render.yaml` supports deployment through a Blueprint.

## Deploy to an Oracle Cloud Infrastructure (OCI) VM

The source is architecture-independent: the included Nginx Docker image serves the static files. Assuming your OCI Linux VM already has Docker and Docker Compose installed, clone your repository or copy the extracted folder to it.

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
docker compose up -d --build
docker compose ps
curl -I http://localhost:8080
```

### Option A — Use Caddy on existing OCI VM

If you already have Caddy serving another site , you can use a separate hostname for the portfolio and add another site block to your existing Caddy configuration.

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

## Edit the content

- Edit `public/index.html` for content, project links, contact details, and SEO metadata.
- Edit `public/styles.css` for the layout, colors, and responsive breakpoints.
- Edit `public/script.js` for mobile navigation, scroll highlighting, and copying the email address.
- Replace `public/assets/Satyam_Kumar_Resume.pdf` when resume changes.

