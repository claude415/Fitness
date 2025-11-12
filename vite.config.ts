import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(() => {
  // // Load environment variables based on the mode (e.g., development, staging, production)
  // const env = loadEnv(mode, process.cwd(), '');

  // // Define the proxy target based on the mode
  // const proxyTarget = mode === 'staging'
  //   ? 'https://rails-template.pixelforce.com.au/' // Staging
  //   : 'http://localhost:3000'; // Development

  return {
    plugins: [react()],
    define: {
      // eslint-disable-next-line no-undef
      'process.env': process.env,
    },
    resolve: {
        alias: {
          // eslint-disable-next-line no-undef
          '@': path.resolve(__dirname, 'src')
        }
      },
    server: {
        host: true,
        proxy: {
            // '/admin/api/': 'http://127.0.0.1:3000/',
          '/admin/api/': {
            target: 'https://admin-template.pixelforce.com.au/',
            changeOrigin: true,
            configure: (proxy, options) => {
              proxy.on('error', (err, req, res) => {
                console.error('[Vite Proxy Error]');
                console.error('Request URL:', req.url);
                console.error('Target:', options.target);
                console.error(err.stack || err.message || err);

                if (!res.headersSent) {
                  res.writeHead(500, {
                    'Content-Type': 'text/plain',
                  });
                }
                res.end('Proxy error');
              });

              proxy.on('proxyReq', (proxyReq, req) => {
                console.log(`[Vite Proxy] Request to target: ${req.url}`);
              });

              proxy.on('proxyRes', (proxyRes, req, res) => {
                console.log(`[Vite Proxy] Response received for: ${req.url}`);
              });
            },
          },
        },
    },
    
    base: './',
  };
});
