import "dotenv/config";
import express from "express";
import cors from "cors";
import {
    redisSubscriber,
    connectRedisSubscriber,
    keyspaceChannelPattern,
} from "./utils/redisClient.js";
import {
    getCurrentState
} from "./controllers/redis.controllers.js"

const port = Number(process.env.PORT || 5000);

const app = express();
const sseClients = new Set();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

let server;
let heartbeat;
let shuttingDown = false;


app.get("/events", async ( _, res) => {
  res.status(200).set({
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no"
  });
  res.flushHeaders();
  res.write("retry: 5000\n\n");
  res.write(": connected\n\n");

  const eventBody = await getCurrentState();
  const event = `data: ${JSON.stringify({
    state: eventBody
  })}\n\n`

  res.write(event);
  sseClients.add(res);

  res.on("close", () => {
    sseClients.delete(res);
  });
});

async function start() {

  await connectRedisSubscriber(sseClients);

  server = app.listen(port, () => {
    console.log(`SSE listener is listening on port ${port} at /events`);
  });

  server.on("error", (error) => {
    console.error("HTTP server error:", error);
    process.exitCode = 1;
    void shutdown("server error");
  });

  heartbeat = setInterval(() => {
    for (const client of sseClients) {
      client.write(": keep-alive\n\n");
    }
  }, 25000);
  heartbeat.unref();
}

async function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;
  console.log(`${signal} received; shutting down`);

  if (heartbeat) {
    clearInterval(heartbeat);
  }

  for (const client of sseClients) {
    client.end();
  }
  sseClients.clear();

  const cleanupErrors = [];

  if (server?.listening) {
    try {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
          } else {
            resolve();
          }
        });
      });
    } catch (error) {
      cleanupErrors.push(error);
    }
  }

  if (redisSubscriber.isOpen) {
    try {
        await redisSubscriber.pUnsubscribe(keyspaceChannelPattern);
      } catch (error) {
        cleanupErrors.push(error);
      }

    try {
      await redisSubscriber.quit();
    } catch (error) {
      cleanupErrors.push(error);
    }
  }

  if (cleanupErrors.length === 0) {
    console.log("Shutdown completed");
  } else {
    console.error("Errors while shutting down:", cleanupErrors);
    process.exitCode = 1;
  }
}

process.once("SIGINT", () => {
  void shutdown("SIGINT");
});

process.once("SIGTERM", () => {
  void shutdown("SIGTERM");
});

start().catch(async (error) => {
  console.error("Failed to start SSE listener:", error);
  process.exitCode = 1;
  await shutdown("startup failure");
});
