# Personal Website

This repository is a template for students. Use it from your own GitHub account, customize the profile, and publish weekly posts written in markdown.

The project builds a static website into `dist/`. There is no backend, database, runtime config fetch, or automation included.

## Install Locally

mise is required for local development. It installs the Node.js version defined in `mise.toml`.

```bash
mise install
mise run install-dependencies
```

## Run Locally

Start the development server:

```bash
mise run start-development-server
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

Post pages are available at friendly URLs such as:

```text
http://localhost:5173/posts/week-0-personal-website.html
```

## Customize Your Profile

Edit `site.config.json`.

```json
{
  "name": "Your Name",
  "role": "Your Role",
  "location": "Your Location",
  "bio": "A short biography.",
  "avatar": "/assets/your-image.jpg",
  "github": "https://github.com/your-user",
  "linkedin": "https://www.linkedin.com/in/your-user"
}
```

Put custom images in `public/assets/`, then point `avatar` to that file.
