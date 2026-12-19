import path from 'path';
import { pathToFileURL } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function emailApiPlugin() {
  return {
    name: 'most-email-api',
    configureServer(server) {
      server.middlewares.use('/api/send-email', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Method Not Allowed' }));
          return;
        }

        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
          if (raw.length > 16384) {
            req.destroy();
          }
        });

        req.on('end', async () => {
          try {
            const payload = JSON.parse(raw || '{}');
            const clientIp =
              (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
              req.socket?.remoteAddress ||
              'local';
            const handlerUrl = pathToFileURL(path.resolve(process.cwd(), 'api/send-email.js')).href;
            const { sendDualEnquiryEmails } = await import(/* @vite-ignore */ handlerUrl);
            await sendDualEnquiryEmails(payload, clientIp);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode =
              err.code === 'RATE_LIMITED'
                ? 429
                : err.code === 'INVALID_EMAIL' || err.code === 'BOT_DETECTED'
                ? 400
                : err.code === 'GMAIL_APP_PASSWORD_MISSING' || err.code === 'SMTP_CREDENTIALS_MISSING'
                ? 503
                : 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                ok: false,
                code: err.code || 'EMAIL_ERROR',
                error: err.message,
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), emailApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['lucide-react', 'react-hot-toast'],
        },
      },
    },
  },
});
