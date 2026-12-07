
import express, { type RequestHandler } from 'express';
import mongoose from 'mongoose';
import serverless from 'serverless-http';

import { createApp } from '../../src/app';
import { connectDatabase } from '../../src/config/db';
import { env } from '../../src/config/env';

// Reuse the database connection while this function instance is warm.
let connectionPromise: Promise<void> | null = null;

const ensureDatabaseConnection = async (): Promise<void> => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!connectionPromise) {
    try {
  const mongoUrl = new URL(env.MONGO_URI);

  console.info('MongoDB diagnostic:', {
    protocol: mongoUrl.protocol,
    hostname: mongoUrl.hostname,
    database: mongoUrl.pathname,
    usernamePresent: Boolean(mongoUrl.username),
    passwordPresent: Boolean(mongoUrl.password),
  });
} catch {
  console.error('MongoDB diagnostic: Invalid connection URI');
}

connectionPromise = connectDatabase(env.MONGO_URI).catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
};

// Connect to MongoDB before allowing API routes to execute.
const databaseMiddleware: RequestHandler = (_req, _res, next) => {
  void ensureDatabaseConnection()
    .then(() => next())
    .catch(next);
};

// Outer Express application handles database initialization.
const app = express();

app.use(databaseMiddleware);

// Reuse your existing Express application, routes and middleware.
app.use(createApp());

// Netlify invokes this handler for incoming API requests.
export const handler = serverless(app);
