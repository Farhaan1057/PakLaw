import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.port, () => {
  console.log("------------------------------------");
  console.log("       PAKLAW BACKEND SERVER");
  console.log("------------------------------------");
  console.log(`Environment: ${env.nodeEnv}`);
  console.log(`Server: http://localhost:${env.port}`);
  console.log(`Health: http://localhost:${env.port}/api/health`);
  console.log("------------------------------------");
});

function shutdown(signal) {
  console.log(`\n${signal} received. Closing server...`);

  server.close(() => {
    console.log("Server closed successfully.");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
