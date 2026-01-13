import { ethers } from "ethers";

export const hashPayment = (
  from,
  to,
  amount,
  nonce,
  contract
) => {
  return ethers.keccak256(
    ethers.solidityPacked(
      ["address", "address", "uint128", "uint256", "address"],
      [from, to, amount, nonce, contract]
    )
  );
};