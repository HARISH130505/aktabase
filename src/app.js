import express from "express";
import cors from "cors";
import "dotenv/config";

import "./jobs/recurring.job.js";

import healthRoutes from "./routes/health.routes.js";
import splitRoutes from "./routes/split.routes.js";
import offlineRoutes from "./routes/offline.routes.js";
import recurringRoutes from "./routes/recurring.routes.js";
import paymentRoutes from "./routes/payment.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/health", healthRoutes);
app.use("/split", splitRoutes);
app.use("/offline", offlineRoutes);
app.use("/recurring", recurringRoutes);
app.use("/payment", paymentRoutes);

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0'; // Listen on all network interfaces

app.listen(PORT, HOST, () => {
  console.log(`✅ SplitBase backend running on http://${HOST}:${PORT}`);
  console.log(`   Network: Shardeum Sphinx (${process.env.SHARDEUM_RPC_URL})`);
  console.log(`   Contract: ${process.env.SPLITBASE_ADDRESS}`);
  console.log(`   Access from mobile: http://<your-ip>:${PORT}`);
});