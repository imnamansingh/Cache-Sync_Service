import { createClient } from "redis";
import { getCurrentState } from "../controllers/redis.controllers.js"

const redisUrl = new URL(process.env.REDIS_URL);

const redisSubscriber = createClient({
  url: redisUrl.toString()
});

redisSubscriber.on("error", (error) => {
  console.error("Redis subscriber error:", error);
});

const redisDatabase = Number(
  redisUrl.pathname.replace(/^\/+/, "") || "0"
);

const keyspacePrefix = `__keyspace@${redisDatabase}__:`;
const keyspaceChannelPattern = `${keyspacePrefix}product:*`

async function handleRedisNotification(message, channel, sseClients) {

  try {
    
    const eventBody = await getCurrentState()

    const event = `data: ${JSON.stringify({
        message,
        channel,
        state: eventBody
    })}\n\n`

    for (const client of sseClients) {
      client.write(event);
    }

  } catch (error) {

    console.log(error.message);

  }

}

async function connectRedisSubscriber(sseClients) {

  if (!redisSubscriber.isOpen) {
    await redisSubscriber.connect();
  }

  await redisSubscriber.pSubscribe(
    keyspaceChannelPattern,
    (message, channel) => handleRedisNotification(message, channel, sseClients)
  );
 
}

export {
    redisSubscriber,
    keyspaceChannelPattern,
    connectRedisSubscriber,
}


