import { relayTx } from "../services/relayer.service.js";
import { ethers } from "ethers";
import {
  createSplitRecord,
  getSplitsForWallet,
  getSplitById,
} from "../utils/splitStore.js";

/**
 * POST /split/create
 * Create a new split and record expense on-chain
 */
export async function createSplit(req, res) {
  try {
    const { title, totalAmount, paidBy, debtors } = req.body;

    if (!title || !totalAmount || !paidBy || !debtors || debtors.length === 0) {
      return res.status(400).json({
        error: "Missing required fields: title, totalAmount, paidBy, debtors",
      });
    }

    // Create split record in memory store
    const split = createSplitRecord({ title, totalAmount, paidBy, debtors });

    // Calculate amount per debtor in token units (6 decimals for MockUSDC)
    const amountPerDebtor = ethers.parseUnits(
      (totalAmount / debtors.length).toFixed(6),
      6
    );

    // Call addExpense on the smart contract
    try {
      const txHash = await relayTx("addExpense", [
        paidBy,
        debtors,
        amountPerDebtor,
      ]);

      res.json({
        success: true,
        split,
        txHash,
        message: "Split created successfully",
      });
    } catch (chainError) {
      // Still return split even if chain call fails (for demo purposes)
      console.error("Chain error (continuing anyway):", chainError.message);
      res.json({
        success: true,
        split,
        txHash: null,
        warning: "Split created locally, chain call failed: " + chainError.message,
      });
    }
  } catch (err) {
    console.error("Error creating split:", err);
    res.status(400).json({ error: err.message });
  }
}

/**
 * GET /split/:walletAddress
 * Get all splits for a wallet
 */
export async function getSplits(req, res) {
  try {
    const { walletAddress } = req.params;

    if (!walletAddress || !ethers.isAddress(walletAddress)) {
      return res.status(400).json({ error: "Invalid wallet address" });
    }

    const splits = getSplitsForWallet(walletAddress);
    res.json(splits);
  } catch (err) {
    console.error("Error getting splits:", err);
    res.status(400).json({ error: err.message });
  }
}

/**
 * POST /split/settle (existing)
 * Settle a split with signature
 */
export async function settleSplit(req, res) {
  try {
    const txHash = await relayTx("settleWithSignature", req.body);
    res.json({ txHash });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

/**
 * GET /split/detail/:splitId
 * Get a specific split by ID
 */
export async function getSplitDetail(req, res) {
  try {
    const { splitId } = req.params;
    const split = getSplitById(splitId);

    if (!split) {
      return res.status(404).json({ error: "Split not found" });
    }

    res.json(split);
  } catch (err) {
    console.error("Error getting split detail:", err);
    res.status(400).json({ error: err.message });
  }
}