import cron from "node-cron";
import { splitBase } from "../config/contracts.js";
import { relayerWallet } from "../config/blockchain.js";

cron.schedule("*/5 * * * *", async () => {
  try {
    const contract = splitBase.connect(relayerWallet);
    const count = await contract.recurringCount();

    for (let i = 1; i <= count; i++) {
      try {
        await contract.executeRecurring(i);
      } catch {}
    }
  } catch (err) {
    console.error("Recurring job error:", err.message);
  }
});