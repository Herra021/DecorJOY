const { onRequest } = require("firebase-functions/v2/https");
const mongoose = require("mongoose");
const { app } = require("./server");
const { connectDB } = require("./config/db");
const { connectRedis } = require("./config/redis");
const { logger } = require("./utils/logger");

let dbConnectPromise = null;
let redisInitStarted = false;

/**
 * Ensure MongoDB is connected once per Cloud Function instance before
 * forwarding HTTP requests to Express.
 */
async function ensureConnections() {
  if (mongoose.connection.readyState !== 1) {
    if (!dbConnectPromise) {
      dbConnectPromise = connectDB().finally(() => {
        dbConnectPromise = null;
      });
    }
    await dbConnectPromise;
  }

  if (!redisInitStarted) {
    redisInitStarted = true;
    connectRedis().catch((err) => {
      logger.warn({ err: err.message }, "Redis background init warning");
    });
  }
}

exports.api = onRequest(
  {
    region: "asia-south1",
    timeoutSeconds: 60,
    memory: "512MiB",
    cors: false,
  },
  async (req, res) => {
    try {
      await ensureConnections();
      return app(req, res);
    } catch (err) {
      logger.error({ err: err.message }, "Cloud Function request initialization failed");
      return res.status(503).json({
        status: "error",
        message: "Service temporarily unavailable",
      });
    }
  }
);

