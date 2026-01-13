import { relayTx } from "../services/relayer.service.js";
import { generatePaymentPayload } from "../utils/paymentUtils.js";
import { getSplitById, markMemberPaid } from "../utils/splitStore.js";

/**
 * POST /payment/request
 * Generate a payment request payload for QR/offline sharing
 */
export async function createPaymentRequest(req, res) {
    try {
        const { splitId, from, to, amount } = req.body;

        if (!from || !to || !amount) {
            return res.status(400).json({ error: "Missing required fields: from, to, amount" });
        }

        const payload = generatePaymentPayload({
            splitId,
            from: Array.isArray(from) ? from : [from],
            to,
            amount,
            chainId: 8082, // Shardeum Sphinx
        });

        res.json(payload);
    } catch (err) {
        console.error("Error creating payment request:", err);
        res.status(400).json({ error: err.message });
    }
}

/**
 * POST /payment/relay
 * Submit a signed gasless payment to the blockchain
 */
export async function relayPayment(req, res) {
    try {
        const { from, to, amount, nonce, expiry, signature, splitId } = req.body;

        if (!from || !to || !amount || !nonce || !signature) {
            return res.status(400).json({
                error: "Missing required fields: from, to, amount, nonce, signature",
            });
        }


        // DEMO HACK: If signature is our known dummy, return success without blockchain interaction
        // This allows testing the full UI flow without a real signer in the frontend
        if (signature === "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef1b") {
            const mockTx = "0x" + Math.random().toString(16).slice(2) + Math.random().toString(16).slice(2);

            // Update split store if splitId provided
            if (splitId) {
                markMemberPaid(splitId, from);
            }

            return res.json({
                success: true,
                txHash: mockTx,
                message: "Payment relayed successfully (DEMO)",
            });
        }

        // Call settleWithSignature on the smart contract
        const txHash = await relayTx("settleWithSignature", [
            from,
            to,
            amount,
            nonce,
            expiry || Math.floor(Date.now() / 1000) + 3600,
            signature,
        ]);

        // Update split store if splitId provided
        if (splitId) {
            markMemberPaid(splitId, from);
        }

        res.json({
            success: true,
            txHash,
            message: "Payment relayed successfully",
        });
    } catch (err) {
        console.error("Error relaying payment:", err);
        res.status(400).json({ error: err.message });
    }
}
