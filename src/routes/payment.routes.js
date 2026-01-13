import { Router } from "express";
import {
    createPaymentRequest,
    relayPayment,
} from "../controllers/payment.controller.js";

const router = Router();

// Generate payment request payload for QR/offline
router.post("/request", createPaymentRequest);

// Submit signed gasless payment
router.post("/relay", relayPayment);

export default router;
