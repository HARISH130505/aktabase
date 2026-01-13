import { relayTx } from "../services/relayer.service.js";

export async function relayOffline(req, res) {
  try {
    const txHash = await relayTx("settleWithSignature", req.body);
    res.json({ txHash });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}