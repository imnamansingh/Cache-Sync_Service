import "dotenv/config"
import { connectDB, disconnectDB } from "./db/index.js";
import { Product } from "./models/product.models.js"

const main = async () => {

    await connectDB();

}

let server;
let shuttingDown = false;

async function shutdown(signal){

    if(shuttingDown) return;

    shuttingDown = true;

    console.log(`${signal} received; shutting down`);

    try {
        
        if(server?.listening){
            await new Promise((resolve, reject) => {
                server.close((error) => {
                if (error) {
                    reject(error);
                } else {
                    resolve();
                }
                });
            });
        }

        await disconnectDB()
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