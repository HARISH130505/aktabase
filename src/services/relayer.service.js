import { splitBase } from "../config/contracts.js";
import { relayerWallet } from "../config/blockchain.js";

export async function relayTx(method, args) {
  const contract = splitBase.connect(relayerWallet);

  const tx = Array.isArray(args)
    ? await contract[method](...args)
    : await contract[method](...Object.values(args));

  const receipt = await tx.wait();
  return receipt.hash;
}
