import { useState } from "react";
import { PREDEFINED_PURCHASE_AMOUNTS } from "../../shared/constants/purchase.constants";
import type { PurchaseModalProps } from "../../shared/interfaces/dashboard-components.interface";

export const PurchaseModal = ({
  isOpen,
  onClose,
  onPurchase,
  isPending,
}: PurchaseModalProps) => {
  const [purchaseAmount, setPurchaseAmount] = useState("");

  const handleSetAmount = (amount: number) => {
    const formatted = new Intl.NumberFormat("en-US").format(amount);
    setPurchaseAmount(`₦${formatted}`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-[100] px-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl relative fade-in">
        <h2 className="text-xl font-bold mb-2">Complete Purchase</h2>
        <p className="text-sm text-muted mb-4">Enter an amount to checkout</p>
        <label className="block text-sm font-medium mb-1.5 text-slate-700">
          Amount to pay
        </label>
        <input
          type="text"
          inputMode="numeric"
          className="input-field mb-6 placeholder-slate-400"
          placeholder="e.g. ₦1,500"
          value={purchaseAmount}
          onChange={(e) => {
            const rawValue = e.target.value.replace(/[^0-9]/g, "");
            if (!rawValue) {
              setPurchaseAmount("");
              return;
            }
            const formatted = new Intl.NumberFormat("en-US").format(
              parseInt(rawValue, 10),
            );
            setPurchaseAmount(`₦${formatted}`);
          }}
        />

        <div className="flex flex-wrap gap-2 mb-6">
          {PREDEFINED_PURCHASE_AMOUNTS.map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => handleSetAmount(amount)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold hover:border-primary hover:text-primary transition-all bg-slate-50 hover:bg-primary/5 active:scale-95 shadow-sm"
            >
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "NGN",
                maximumFractionDigits: 0,
              }).format(amount)}
            </button>
          ))}
        </div>
        <div className="flex gap-3 justify-end">
          <button
            className="btn btn-outline py-2 px-4 shadow-sm"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </button>
          <button
            className="btn btn-primary py-2 px-4"
            onClick={() => {
              const rawAmount = Number(purchaseAmount.replace(/[^0-9]/g, ""));
              if (rawAmount > 0) {
                onPurchase(rawAmount);
                setPurchaseAmount("");
              }
            }}
            disabled={
              isPending ||
              !purchaseAmount ||
              Number(purchaseAmount.replace(/[^0-9]/g, "")) <= 0
            }
          >
            {isPending ? "Processing..." : "Buy Now"}
          </button>
        </div>
      </div>
    </div>
  );
};
