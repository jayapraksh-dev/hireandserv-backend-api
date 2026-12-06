import cors from "cors";
import "dotenv/config";
import express from "express";

import { connectDatabase } from "./config/database.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/health", healthRoutes);

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
