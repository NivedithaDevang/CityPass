import { httpServerHandler } from "cloudflare:node";
import app from "./app.js";
import { connectDB } from "./config/database.js";
import { SERVER_PORT } from "./config/env.js";

const PORT: number | string = SERVER_PORT ?? 3000;

// Start local HTTP server only when running outside Cloudflare Workers
if (typeof WebSocketPair === "undefined") {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Database connection failed. Shutting down server:", error);
      process.exit(1);
    });
}

export default httpServerHandler(app);
