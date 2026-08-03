import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { migrate } from './migrate.js';
import taskRoutes from './routes/tasks.js';
import eventRoutes from './routes/events.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/events', eventRoutes);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Export the app for Vercel serverless
export default app;

// Start server locally (Vercel will ignore this and use the exported app directly)
if (process.env.NODE_ENV !== 'production') {
  async function start() {
    try {
      await migrate();
      app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
      });
    } catch (err) {
      console.error('Failed to start server:', err);
      process.exit(1);
    }
  }

  start();
}
