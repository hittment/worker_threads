import { Worker } from "worker_threads";

function runWorker() {
    return new Promise((resolve, reject) => {
        const worker = new Worker(new URL("./worker.js", import.meta.url), {});

        worker.on("message", () => {
            console.log("Worker started");
            resolve(result);
        });

        worker.on("error", reject);

        worker.on("exit", (code) => {
            if (code !== 0) {
                reject(new Error(`Worker stopped with exit code ${code}`));
            }
        });
    });
}

async function main() {
    await runWorker();
}
console.log(`Main thread started`);
setTimeout(()=>main(), 30000)