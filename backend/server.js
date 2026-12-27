import "dotenv/config.js";
import cors from "cors";
import express from "express";
import db from "./db/db.config.js";
import { initDatabase } from "./db/init.js";
import mainRouter from "./src/api/main.routes.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : "*",
  }),
);
app.use(express.json()); // It parse JSON data

const PORT = process.env.PORT || 3008;

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api", mainRouter);

app.use(errorHandler); // Final middleware for error handling

async function waitForDatabase(attempts = 10, delayMs = 3000) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const connection = await db.getConnection();
      connection.release();
      await initDatabase();
      return;
    } catch (err) {
      console.error(
        `Database not ready (attempt ${attempt}/${attempts}): ${err.message}`,
      );
      if (attempt === attempts) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

async function startServer() {
  try {
    await waitForDatabase();
    console.log("Database connected and schema ready.");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Error starting server:", err.message);
    process.exit(1);
  }
}

startServer();
