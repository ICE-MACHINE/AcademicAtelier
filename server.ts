import "reflect-metadata";
import express from "express";
import cors from "cors";
import path from "path";
import { createServer as createViteServer } from "vite";
import { AppDataSource } from "./backend/data-source.js";
import authRoutes from "./backend/routes/auth.routes.js";
import courseRoutes from "./backend/routes/course.routes.js";
import { fileURLToPath } from "url";

async function startServer() {
  // Initialize Database
  try {
    await AppDataSource.initialize();
    console.log("Data Source has been initialized!");
  } catch (err) {
    console.error("Error during Data Source initialization", err);
  }

  const app = express();
  const PORT = parseInt(process.env.PORT || "3000", 10);
  app.use(cors());
  app.use(express.json());

  // --- API Routes ---
  app.use("/api/auth", authRoutes);
  app.use("/api/courses", courseRoutes);

  // --- Vite / Static Serving ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const distPath = path.resolve(__dirname, "../dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
