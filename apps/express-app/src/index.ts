import express, { Application } from 'express';
import path from 'path';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app: Application = express();
const PORT = process.env.PORT || 3001;
const NEXT_APP_PORT = 4001;

// Serve static files from the static directory
app.use('/static', express.static(path.join(__dirname, '../static')));

// Simple route
app.get('/', (req, res) => {
  res.json({ message: 'Hello from Express TypeScript!' });
});

// Route to serve the HTML page
app.get('/some-route', (req, res) => {
  res.sendFile(path.join(__dirname, '../static/index.html'));
});

// Reverse proxy to Next.js app
app.use('/next-route', createProxyMiddleware({
  target: `http://localhost:${NEXT_APP_PORT}`,
  changeOrigin: true,
  pathRewrite: {
    '^/next-route': '', // Remove /next-route prefix when forwarding
  }
}));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
