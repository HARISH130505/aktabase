import { Router } from "express";
import { executeRecurringNow } from "../controllers/recurring.controller.js";

const router = Router();
router.post("/execute/:id", executeRecurringNow);

export default router;