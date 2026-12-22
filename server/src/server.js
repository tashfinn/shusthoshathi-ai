import { getLlmConfig } from './services/aiService.js';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDB, getDBStatus } from './config/db.js';
import { mockStore } from './utils/mockStore.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import familyRoutes from './routes/familyRoutes.js';
import medicineRoutes from './routes/medicineRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import emergencyRoutes from './routes/emergencyRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

// Error handling middleware
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security and utility middleware
app.use(helmet());
// Only the configured front-end origins may call the API from a browser
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
app.use(
  cors({
    origin: (origin, cb) => {
      // Same-origin requests, curl and the Vite proxy send no Origin header
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
  })
);
// Behind Vercel's proxy: use the real client IP for rate limiting
app.set('trust proxy', 1);
app.use(express.json());

// Make sure the database connection is ready before any API handler runs
// (on Vercel a cold start would otherwise answer the first requests from the demo store).
app.use('/api', async (req, res, next) => {
  try { await mockStore.ready; } catch { /* demo store seeding failed; continue */ }
  if (process.env.MONGODB_URI) {
    try { await connectDB(); } catch { /* falls back to Safe Session Mode */ }
  }
  next();
});
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// System Health Check endpoint
app.get('/api/health', (req, res) => {
  const llm = getLlmConfig({ oidcToken: req.headers['x-vercel-oidc-token'] });

  res.json({
    status: 'healthy',
    platform: 'ShusthoShathi AI - Smart Family Healthcare Platform',
    version: '1.1.0',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    database: getDBStatus(),
    aiService: {
      modelConfigured: llm.configured,
      activeEngine: llm.configured
        ? `Open-weights model via OpenAI-compatible API (${llm.models.join(' -> ')}), embedded safe engine as fallback`
        : 'ShusthoShathi Clinical Knowledge & Emergency Triage Engine (Embedded)',
      emergencyTriageActive: true,
      clinicalSafetyBoundary: 'Strict Non-Diagnostic & Zero-Prescription Enforcement',
    },
    modules: [
      'AI Health Assistant (Strict Non-Diagnostic Safety Boundary)',
      'Medicine Management & Reminders',
      'Doctor Appointment Hub',
      'Family Healthcare Dashboard',
      'Emergency Contacts & Bangladesh National Helplines',
    ],
  });
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/family', familyRoutes);
app.use('/api/medicines', medicineRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/ai', aiRoutes);

// Error Handling
app.use(notFound);
app.use(errorHandler);

// Connect to Database asynchronously (skipped on Vercel when no database is configured)
if (!(process.env.VERCEL && !process.env.MONGODB_URI)) connectDB();

// On Vercel the app is exported as a serverless function instead of listening on a port
const server = process.env.VERCEL ? null : app.listen(PORT, '0.0.0.0', () => {
  console.log(`====================================================`);
  console.log(`🚀 ShusthoShathi AI API Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🔒 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`====================================================`);
});

export default app;
