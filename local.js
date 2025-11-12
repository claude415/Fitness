const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const path = require("path");

const app = express();

app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.originalUrl}`);
  next();
});

app.use("/admin/api", createProxyMiddleware({
  target: 'https://admin-template.pixelforce.com.au/admin/api',
  changeOrigin: true,
  logLevel: 'debug',
  on: {
    proxyReq(proxyReq, req, res) {
    console.log(`[ProxyReq] ${req.method} ${req.originalUrl} -> ${proxyReq.host} ${proxyReq.path} ${proxyReq.protocol} ${proxyReq.method}`);
    },
    proxyRes(proxyRes, req, res) {
      // console.log(proxyRes, '##')
      console.log(`[ProxyRes] ${req.method} ${req.originalUrl} <- ${proxyRes.statusCode}`);
    },
    error(err, req, res) {
      console.error(`[ProxyError] ${req.method} ${req.originalUrl} -`, err.message);
    },
  }
  
}));

app.use(express.static(path.join(__dirname, "dist")));

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "dist/index.html"));
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});