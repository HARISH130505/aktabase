import { ethers } from "ethers";

/**
 * Generate a payment request payload for QR/offline sharing
 */
export function generatePaymentPayload({ splitId, from, to, amount, chainId }) {
    const nonce = Math.floor(Math.random() * 1000000);
    const expiry = Math.floor(Date.now() / 1000) + 3600; // 1 hour from now

    return {
        type: "SPLITBASE_PAYMENT_REQUEST",
        splitId,
        from,
        to,
        amount: ethers.parseUnits(amount.toString(), 6).toString(), // MockUSDC has 6 decimals
        nonce,
        expiry,
        chainId: chainId || 8082, // Shardeum Sphinx
        timestamp: Date.now(),
    };
}

/**
 * Verify a signed payment payload
 */
export function verifyPaymentSignature(payload, signature) {
    try {
        const message = ethers.solidityPacked(
            ["address", "address", "uint128", "uint256", "uint256"],
            [payload.from, payload.to, payload.amount, payload.nonce, payload.expiry]
        );

        const messageHash = ethers.keccak256(message);
        const recoveredAddress = ethers.recoverAddress(
            ethers.hashMessage(ethers.getBytes(messageHash)),
            signature
        );

        return recoveredAddress.toLowerCase() === payload.from.toLowerCase();
    } catch (error) {
        console.error("Signature verification failed:", error);
        return false;
    }
}
