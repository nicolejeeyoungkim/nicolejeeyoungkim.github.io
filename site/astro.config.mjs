import { defineConfig } from 'astro/config';

// Pages build to plain files (work.html, content.html) with relative links,
// so the site works at any address: github.io, pages.dev or a custom domain.
export default defineConfig({
  build: { format: 'file', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
