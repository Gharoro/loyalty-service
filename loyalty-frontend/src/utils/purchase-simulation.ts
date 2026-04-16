import type { PurchaseSimulationData } from "../shared/interfaces/api.interface";

export const generatePurchaseSimulationData = (
  amount: number,
): PurchaseSimulationData => {
  const totalPurchaseCount =
    amount <= 5000 ? 1 : Math.floor(Math.random() * 9) + 2;
  const purchaseReference = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  const totalSpend = Math.floor(Math.random() * 199501) + 500;

  return { totalPurchaseCount, purchaseReference, totalSpend };
};
