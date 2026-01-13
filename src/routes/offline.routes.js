import { Router } from "express";
import { relayOffline } from "../controllers/offline.controller.js";

const router = Router();
router.post("/relay", relayOffline);

export default router;