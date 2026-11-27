import express from 'express';
import * as dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { join } from 'path';
import { clientError, serverError } from './controllers';
import router from './routes';

dotenv.config();

const { PORT, NODE_ENV } = process.env;
const app = express();

app.set('port', PORT || 5000);
app.use([express.json({ limit: '10mb' }), express.urlencoded({ extended: true, limit: '10mb' }), cookieParser()]);

// Allow the mobile web build (hosted separately) to call the API
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  return next();
});

// API routes
app.use('/api/v1', router);

// Optional: test route to confirm backend is running
app.get('/wasslni-server', (req, res) => {
  res.send('Wasslni backend is running!');
});

// Serve the React client build (same origin, no CORS needed for the website)
const clientBuildPath = join(__dirname, '..', '..', 'client', 'build');
app.get('/', (req, res) => res.redirect('/wasslni'));
app.use(express.static(clientBuildPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  return res.sendFile(join(clientBuildPath, 'index.html'), (err) => {
    if (err) next();
  });
});

// Error handling
app.use(clientError);
app.use(serverError);

export default app;
