import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL
});

redisClient.on('error', (err) => console.error('Redis Client Error:', err));
redisClient.on('connect', () => console.log('Connected to Redis container'));

async function connectRedis() {

  if (!redisClient.isOpen) {
    await redisClient.connect();
  }

}

async function disconnectRedis() {

  if(redisClient.isOpen){
    await redisClient.quit()
  }

}

export { redisClient, connectRedis, disconnectRedis };