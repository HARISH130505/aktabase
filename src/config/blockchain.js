import { ethers } from "ethers";

export const provider = new ethers.JsonRpcProvider(
  process.env.SHARDEUM_RPC_URL || "https://api-mezame.shardeum.org"
);

export const relayerWallet = new ethers.Wallet(
  process.env.RELAYER_PRIVATE_KEY || "0x8cc4d4097d87e9d9a8c3cba826b7da24a91cf7497d585b0f0524716335e4d8c9",
  provider
);