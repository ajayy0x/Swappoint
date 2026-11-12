import { describe, expect, it } from "vitest";
import { canPublish, cashDifference, describeCashDifference, formatNaira } from "./valuation";

describe("cash difference", () => {
  it("is offered value minus requested value", () => {
    expect(cashDifference(900_000, 1_200_000)).toBe(-300_000);
    expect(cashDifference(1_500_000, 1_200_000)).toBe(300_000);
  });

  it("asks the person making the offer to add cash when their item is worth less", () => {
    expect(describeCashDifference(-300_000)).toEqual({ payer: "offerer", amount: 300_000 });
  });
});

describe("publishing", () => {
  it("blocks a listing with no AI valuation", () => {
    expect(canPublish({ aiValue: null })).toBe(false);
    expect(canPublish({})).toBe(false);
  });

  it("allows a listing once it has an AI valuation", () => {
    expect(canPublish({ aiValue: { low: 800_000, high: 950_000 } })).toBe(true);
  });
});

describe("prices", () => {
  it("are shown in Naira", () => {
    expect(formatNaira(18_500_000)).toBe("₦18,500,000");
  });
});
