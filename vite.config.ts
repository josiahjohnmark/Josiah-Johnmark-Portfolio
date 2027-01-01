import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { fileURLToPath } from 'url';
import { experience } from './src/data/experience';

const root = path.dirname(fileURLToPath(import.meta.url));

/**
 * In production Vercel rewrites /admin to /admin.html (see vercel.json).
 * In local development, this plugin serves /admin.html and provides lightweight
 * local handlers for /api/ routes so the admin panel is 100% usable without Vercel CLI.
 */
function adminRoute(): Plugin {
  let localSignedIn = true; // In local dev, grant easy access

  return {
    name: 'admin-route',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0] || '';

        // Rewrite /admin route to admin.html
        if (url === '/admin' || url === '/admin/') {
          req.url = '/admin.html';
          return next();
        }

        // Local development mock for /api/auth
        if (url === '/api/auth') {
          res.setHeader('Content-Type', 'application/json');
          if (req.method === 'GET') {
            res.end(JSON.stringify({ signedIn: localSignedIn }));
            return;
          }
          if (req.method === 'POST') {
            localSignedIn = true;
            res.end(JSON.stringify({ signedIn: true }));
            return;
          }
          if (req.method === 'DELETE') {
            localSignedIn = false;
            res.end(JSON.stringify({ signedIn: false }));
            return;
          }
        }

        // Local development mock for /api/status
        if (url === '/api/status') {
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              env: {
                LOCAL_DEV: true,
                ADMIN_PASSWORD: true,
                SESSION_SECRET: true,
                GITHUB_TOKEN: true,
              },
              github: { ok: true, repo: 'Josiah-Johnmark-Portfolio (local)' },
            })
          );
          return;
        }

        // Local development mock for /api/content
        if (url === '/api/content') {
          const contentFilePath = path.resolve(root, 'src/data/content.json');

          if (req.method === 'GET') {
            res.setHeader('Content-Type', 'application/json');
            try {
              const fileContent = fs.readFileSync(contentFilePath, 'utf-8');
              res.end(JSON.stringify({ content: JSON.parse(fileContent), sha: 'local-dev' }));
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: (err as Error).message }));
            }
            return;
          }

          if (req.method === 'PUT') {
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });
            req.on('end', () => {
              try {
                const parsed = JSON.parse(body);
                if (parsed.content) {
                  fs.writeFileSync(contentFilePath, JSON.stringify(parsed.content, null, 2) + '\n', 'utf-8');
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ sha: 'local-dev', commit: 'local-saved' }));
                } else {
                  res.statusCode = 400;
                  res.end(JSON.stringify({ error: 'Missing content payload' }));
                }
              } catch (err) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: (err as Error).message }));
              }
            });
            return;
          }
        }

        // Local development mock for /api/upload
        if (url === '/api/upload' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const { folder, name, data } = JSON.parse(body);
              const targetDir = path.resolve(root, 'public', folder || 'images');
              fs.mkdirSync(targetDir, { recursive: true });
              const targetFile = path.resolve(targetDir, name);
              const buffer = Buffer.from(data, 'base64');
              fs.writeFileSync(targetFile, buffer);
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  path: `/${folder || 'images'}/${name}`,
                  bytes: buffer.byteLength,
                  commit: 'local',
                })
              );
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: (err as Error).message }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

/**
 * Injects clean, semantic HTML from src/data/content.json into dist/index.html
 * at build time so search engines, social scrapers, and AI crawlers index the
 * full portfolio without waiting for client-side React hydration. React replaces
 * #root on mount; the copy is visually hidden so it never flashes on screen.
 */
function seoFallback(): Plugin {
  const esc = (s: unknown): string =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return {
    name: 'seo-fallback',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      if (!ctx.filename.endsWith('index.html')) return html;
      const contentPath = path.resolve(root, 'src/data/content.json');
      const data = JSON.parse(fs.readFileSync(contentPath, 'utf-8'));

      const socialsHtml = (data.socials || [])
        .filter((s: { url?: string | null }) => Boolean(s.url))
        .map(
          (s: { label: string; url: string }) =>
            `<li><a href="${esc(s.url)}" rel="noopener noreferrer">${esc(s.label)}</a></li>`
        )
        .join('');

      const factsHtml = (data.about?.facts || [])
        .map((f: { label: string; value: string }) => `<dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`)
        .join('');

      const paragraphsHtml = (data.about?.paragraphs || [])
        .map((p: string) => `<p>${esc(p)}</p>`)
        .join('');

      const projectsHtml = (data.projects || [])
        .map((pr: {
          title: string;
          kind: string;
          year: string;
          summary: string;
          role: string;
          platform: string;
          liveUrl?: string;
          tools?: string[];
        }) => {
          const link = pr.liveUrl
            ? `<p><a href="${esc(pr.liveUrl)}" rel="noopener noreferrer">${esc(pr.title)}</a></p>`
            : '';
          const tools = (pr.tools || []).map(esc).join(', ');
          return `<article><h3>${esc(pr.title)} (${esc(pr.kind)}, ${esc(pr.year)})</h3><p>${esc(pr.summary)}</p><p>Role: ${esc(pr.role)} · Platform: ${esc(pr.platform)}${tools ? ` · Tools: ${tools}` : ''}</p>${link}</article>`;
        })
        .join('');

      const experienceHtml = experience
        .map((r) => `<li><h3>${esc(r.role)}, ${esc(r.company)} (${esc(r.years)})</h3><p>${esc(r.terms)}. ${esc(r.line)}</p></li>`)
        .join('');

      const capabilitiesHtml = (data.capabilities || [])
        .map(
          (c: { title: string; body: string; tools?: string[] }) =>
            `<li><h3>${esc(c.title)}</h3><p>${esc(c.body)}</p><p>${(c.tools || []).map(esc).join(', ')}</p></li>`
        )
        .join('');

      /* Visually hidden: crawlers read it, people never see unstyled text
         flash before React replaces #root. */
      const fallback = `<div style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap">
        <header><p>${esc(data.profile?.name)} — ${esc(data.profile?.role)}</p></header>
        <main>
          <section>
            <h1>${esc(data.profile?.name)} — ${esc(data.profile?.role)}</h1>
            <p>Josiah Johnmark (Josiah Nanjul Johnmark, also known as JosyArt) is a Nigerian motion designer, UI/UX designer and developer. He makes motion graphics and edits video for brands, and designs and builds websites, apps and games, including the mobile game Ludo NX. He started as a pencil portrait artist.</p>
            <p>${esc(data.profile?.statement)}</p>
            <p>${esc(data.profile?.location)}</p>
          </section>
          <section id="work"><h2>Selected work</h2>${projectsHtml}</section>
          <section id="experience"><h2>Experience</h2><ul>${experienceHtml}</ul></section>
          <section id="about"><h2>About ${esc(data.profile?.name)}</h2>${paragraphsHtml}<p>${esc(data.about?.closing)}</p><dl>${factsHtml}</dl></section>
          <section id="capabilities"><h2>What I do</h2><ul>${capabilitiesHtml}</ul></section>
          <section id="contact">
            <h2>Contact</h2>
            <p><a href="mailto:${esc(data.profile?.email)}">${esc(data.profile?.email)}</a></p>
            <ul>${socialsHtml}</ul>
          </section>
        </main>
      </div>`;

      return html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), adminRoute(), seoFallback()],
  resolve: {
    alias: { '@': path.resolve(root, '.') },
  },
  build: {
    target: 'es2020',
    cssMinify: 'lightningcss',
    rollupOptions: {
      input: {
        main: path.resolve(root, 'index.html'),
        admin: path.resolve(root, 'admin.html'),
      },
    },
  },
});
