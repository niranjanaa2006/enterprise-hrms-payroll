import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();

// Parse JSON request body
app.use(express.json());

// Allow frontend requests later
app.use(cors());

// Security headers
app.use(helmet());

// Prevent brute force attacks
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,   // 15 mins
    max: 100                    // 100 requests max
  })
);

export default app;