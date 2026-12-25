# Hosting and Deployment Guide

[Українська](../../uk/operations/HOSTING_AND_DEPLOYMENT.md) | [Русский](../../ru/operations/HOSTING_AND_DEPLOYMENT.md) | **English**

## Official deployment

The current official public deployment is GitHub Pages:

https://wqwqwqwq44331100.github.io/AEON-CORE/

The deployment workflow is in .github/workflows/static.yml. It publishes the repository's static files from the main branch. The site does not require a build command, application server, database, or environment secrets.

## Required repository setup

1. Keep the repository available to the configured GitHub Pages workflow.
2. In repository Settings → Pages, select GitHub Actions as the build and deployment source.
3. Ensure the workflow has the required pages: write and id-token: write permissions.
4. Push an approved change to main or manually run the deployment workflow.
5. Confirm the deployment environment reports a successful deployment and that the root, Ukrainian, Russian, and English pages load over HTTPS.
6. Confirm the sitemap and robots files are publicly available at /sitemap.xml and /robots.txt.

The current workflow uploads the repository root as the Pages artifact. Do not add build tooling unless the application architecture is deliberately changed and the deployment workflow is updated with it.

## Technical hosting requirements

The application expects a static host that serves HTML, CSS, JavaScript, JSON web manifests, SVG assets, and sw.js over HTTPS. Service workers and Web Crypto require a secure context, typically HTTPS or localhost during development.

The site uses relative resource paths and separate /uk/, /ru/, and /en/ entry points. The deployment must preserve those paths. The service-worker scope and cache list must be reviewed if the site is moved to a different URL prefix.

## Restrictions on third-party hosting

The current project license does not grant permission to mirror, rehost, redistribute, or publish a modified copy on another hosting provider. Do not deploy the source to Netlify, Vercel, Cloudflare Pages, a private server, or another distribution host unless the relevant rights holder has first granted written permission.

This guide documents the approved GitHub Pages deployment. A technically compatible hosting platform is not, by itself, a legally authorized distribution channel.

## Deployment verification

After each deployment, verify:

- The GitHub Actions deployment job completed successfully.
- The root gateway and all three language pages return successfully over HTTPS.
- CSS, JavaScript, icon, manifests, and service-worker registration load without missing-resource errors.
- The browser console contains no new uncaught exceptions.
- The latest source-quality and browser smoke workflows pass.
- Lighthouse results for the root, Ukrainian, Russian, and English pages are reviewed.
- robots.txt points to the current sitemap and the sitemap lists only canonical public routes.
