import { defineConfig } from 'astro/config';

// Automatically infer GitHub Pages site & base when built in GitHub Actions.
// If deploying to a custom domain (CNAME) or user root repo (<user>.github.io),
// set site to your domain and base to '/'.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserRootRepo = owner && repo && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site = owner ? `https://${owner}.github.io` : 'https://danger-khan.github.io';
const base = repo && !isUserRootRepo ? `/${repo}` : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
});
