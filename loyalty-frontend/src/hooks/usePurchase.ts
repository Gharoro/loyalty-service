import { useMutation } from "@tanstack/react-query";
import { api } from "../services/api";
import { generatePurchaseSimulationData } from "../utils/purchase-simulation";
import type { UsePurchaseOptions } from "../shared/interfaces/api.interface";

export const usePurchase = (options?: UsePurchaseOptions) => {
  return useMutation({
    mutationFn: (amount: number) => {
      const { totalPurchaseCount, purchaseReference, totalSpend } =
        generatePurchaseSimulationData(amount);

      return api.purchase(
        amount,
        totalPurchaseCount,
        purchaseReference,
        totalSpend,
      );
    },
    onSuccess: options?.onSuccess,
    onError: options?.onError,
  });
};
