import "dotenv/config"
import { connectDB, disconnectDB } from "./db/index.js";
import { Product } from "./models/product.models.js"
import { redisClient, connectRedis, disconnectRedis } from "./utils/redisClient.js"

const resumeAfterTokenKey = "products_stream:resume_token"
const TTL_SECONDS = Number(process.env.TTL_SECONDS) || 300;
let changeStream;

const startChangeStream = async () => {

    const pipeline = [
        {
        $match: {
            operationType: { $in: ['update', 'replace', 'delete'] },
        },
        },
    ];

    const options = {
        fullDocument: 'updateLookup'
    }

    const resumeTokenRemainingPttl = await redisClient.pTTL(resumeAfterTokenKey);

    if(resumeTokenRemainingPttl > 0){

        const tokenValue = await redisClient.get(resumeAfterTokenKey);
        const tokenValueObject = JSON.parse(tokenValue);
        options.resumeAfter = tokenValueObject;

    }

    changeStream = Product.watch(pipeline, options);

    changeStream.on('change', async (event) => {
        
        try {

            const saveResumeAfterIdInRedis = async () => {
    
                const resumeAfterObject = event._id;
                await redisClient.set(resumeAfterTokenKey, JSON.stringify(resumeAfterObject), {
                    PX: TTL_SECONDS * 1000
                })
    
            }
    
            const productId = event.documentKey._id.toString();
            const cacheKey = `product:${productId}`;
    
            if (event.operationType === 'delete') {
                await redisClient.del(cacheKey);
                await saveResumeAfterIdInRedis();
                return;
            }
    
      
            const remainingPttl = await redisClient.pTTL(cacheKey);
    
      
            if (remainingPttl > 0 && event.fullDocument) {
                await redisClient.set(cacheKey, JSON.stringify(event.fullDocument), {
                PX: remainingPttl
                });
                console.log(`Synced ${cacheKey} in-place (TTL preserved: ${remainingPttl}ms)`);
            }
    
            await saveResumeAfterIdInRedis();

        } catch (error) {
            
            console.log("Error while syncing Product collection and Redis state: ", error.message);

        }

    });

    changeStream.on('error', (error) => {

        console.error('Change stream error:', error);

    });

}

const main = async () => {

    await connectRedis();

    await connectDB();
    await startChangeStream();

}

let shuttingDown = false;

async function shutdown(signal){

    if(shuttingDown) return;

    shuttingDown = true;

    console.log(`${signal} received; shutting down`);

    try {

        await changeStream.close();
        await disconnectDB();

        disconnectRedis();
        
        console.log("shutdown completed")

    } catch (error) {
        console.log("Error while shutting down: ", error)
        process.exitCode = 1;
    }
}

process.once("SIGINT", () => {
    void shutdown("SIGINT");
})

process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
})

main()
    .catch((error) => {
        console.log(error.message);
        process.exitCode = 1;
    })