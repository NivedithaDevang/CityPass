import { httpServerHandler } from "cloudflare:node";
import app from "./app.js";
import { connectDB } from "./config/database.js";
import { SERVER_PORT } from "./config/env.js";

const PORT: number = Number(SERVER_PORT) || 3000;

if (typeof WebSocketPair === "undefined") {
  // Local / Node.js environment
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
} else {
  // Cloudflare Workers environment
  app.listen(PORT);
}

export default httpServerHandler({ port: PORT });