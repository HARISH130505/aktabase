// In-memory store for split metadata
// In production, use a database like MongoDB or PostgreSQL

const splits = new Map();
let splitIdCounter = 1;

export function createSplitRecord({ title, totalAmount, paidBy, debtors }) {
  const id = `split_${splitIdCounter++}`;
  const amountPerDebtor = totalAmount / debtors.length;

  const members = debtors.map((walletId) => ({
    walletId,
    name: walletId.slice(0, 6) + "..." + walletId.slice(-4),
    paid: false,
  }));

  const split = {
    id,
    title,
    amount: totalAmount,
    amountPerDebtor,
    paidBy,
    members,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  splits.set(id, split);
  return split;
}

export function getSplitsForWallet(walletAddress) {
  const result = [];
  const addr = walletAddress.toLowerCase();

  for (const split of splits.values()) {
    const isPaidBy = split.paidBy.toLowerCase() === addr;
    const isDebtor = split.members.some(
      (m) => m.walletId.toLowerCase() === addr
    );

    if (isPaidBy || isDebtor) {
      result.push(split);
    }
  }

  return result;
}

export function getSplitById(splitId) {
  return splits.get(splitId);
}

export function markMemberPaid(splitId, walletAddress) {
  const split = splits.get(splitId);
  if (!split) return null;

  const member = split.members.find(
    (m) => m.walletId.toLowerCase() === walletAddress.toLowerCase()
  );

  if (member) {
    member.paid = true;

    // Check if all members paid
    if (split.members.every((m) => m.paid)) {
      split.status = "completed";
    }
  }

  return split;
}

export function getAllSplits() {
  return Array.from(splits.values());
}
