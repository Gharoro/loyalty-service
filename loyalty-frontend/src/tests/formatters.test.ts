import { expect, test, describe } from "vitest";
import { formatNumber, formatNaira } from "../utils/formatters";

describe("Formatters Logic", () => {
  test("formatNumber should format correctly with commas", () => {
    expect(formatNumber(1000)).toBe("1,000");
    expect(formatNumber(1000000)).toBe("1,000,000");
  });

  test("formatNumber should handle edge cases safely", () => {
    expect(formatNumber(null as any)).toBe("0");
    expect(formatNumber(undefined as any)).toBe("0");
    expect(formatNumber(NaN)).toBe("0");
  });

  test("formatNaira should include the Naira symbol and Decimals", () => {
    const result = formatNaira(2500.5);
    expect(result).toContain("₦");
    expect(result).toContain("2,500.50");
  });

  test("formatNaira should handle zero and nulls", () => {
    expect(formatNaira(0)).toContain("0.00");
    expect(formatNaira(null as any)).toBe("₦0.00");
  });
});
