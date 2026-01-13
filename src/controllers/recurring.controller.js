import { relayTx } from "../services/relayer.service.js";

export async function executeRecurringNow(req, res) {
  try {
    const txHash = await relayTx(
      "executeRecurring",
      [req.params.id]
    );
    res.json({ txHash });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
