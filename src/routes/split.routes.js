import { Router } from "express";
import {
    createSplit,
    getSplits,
    settleSplit,
    getSplitDetail,
} from "../controllers/split.controller.js";

const router = Router();

// Create a new split
router.post("/create", createSplit);

// Get all splits for a wallet
router.get("/:walletAddress", getSplits);

// Get specific split details
router.get("/detail/:splitId", getSplitDetail);

// Settle a split with signature (existing)
router.post("/settle", settleSplit);

export default router;