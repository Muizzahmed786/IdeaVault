import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { connectDB } from "./database/db.js";
import authRoutes from "./routes/authRoutes.js";
import ideaRoutes from "./routes/ideaRoutes.js";
import reminderRoutes from "./routes/reminderRoutes.js";
import { startReminderService } from "./services/reminderService.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for dev simplicity
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ideas', ideaRoutes);
app.use('/api/reminders', reminderRoutes);

// Root Health Check Route
app.get('/', (req, res) => {
  res.json({ message: 'IdeaVault API is running...' });
});

const startServer = async () => {
  await connectDB();

  // Start background reminder worker
  startReminderService(30000);

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();