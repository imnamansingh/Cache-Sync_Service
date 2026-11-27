
import { redisClient } from "../utils/redisClient.js";

const getCurrentState = async (_, res, next) => {
    try {
        const state = {};

        for await (const keys of redisClient.scanIterator({
            MATCH: "product:*",
            COUNT: 100
        })) {
            if (keys.length === 0) {
                continue;
            }

            const values = await redisClient.mGet(keys);

            for (let index = 0; index < keys.length; index += 1) {
                const value = values[index];
                if (value === null) {
                    continue;
                }

                try {
                    state[keys[index]] = JSON.parse(value);
                } catch (error) {
                    throw new Error(
                        `Invalid JSON stored for Redis key ${keys[index]}: ${error.message}`
                    );
                }
            }
        }

        return res.status(200).json(state);
    } catch (error) {
        console.error("Failed to fetch product cache state from Redis:", error);
        return next(error);
    }
}

export {
    getCurrentState
}