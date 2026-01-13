import { ethers } from "ethers";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { provider } from "./blockchain.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const splitBaseAbiPath = path.join(
  __dirname,
  "../contracts/abis/SplitBase.json"
);

const SplitBaseABI = JSON.parse(
  fs.readFileSync(splitBaseAbiPath, "utf8")
);

export const splitBase = new ethers.Contract(
  process.env.SPLITBASE_ADDRESS || "0x2264E190A485C638E5EfBCb0e80548E0Fac28aCc",
  SplitBaseABI,
  provider
);
