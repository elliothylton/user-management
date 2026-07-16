import { defineConfig } from 'vite';

// No JSX is used in this project — all React elements are written with the
// `htm` tagged-template helper (bound to React.createElement). That means we
// don't need @vitejs/plugin-react or any JSX transform.
export default defineConfig({
  // On GitHub Pages a project site is served from `/<repo>/`, so the CI build
  // passes the repo name via VITE_BASE. Locally (and for user/​org sites) it
  // falls back to '/'.
  base: process.env.VITE_BASE || '/',
  server: {
    port: 5173,
    open: true,
  },
  preview: {
    // Allow tunnel hostnames (Cloudflare, ngrok, etc.) when sharing previews.
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
    sourcemap: true,
  },
});
