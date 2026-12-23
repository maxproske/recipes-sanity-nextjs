import { describe, it, expect } from "vitest";
import {
  convertCups,
  formatValue,
  filterAmounts,
} from "../amountHelpers.js";

describe("convertCups", () => {
  it("converts cups to metric weight (grams)", () => {
    const result = convertCups(2, 120, "Weight", "Metric");
    expect(result.value).toBe(240);
  });

  it("converts cups to imperial weight (oz)", () => {
    const result = convertCups(1, 120, "Weight", "Imperial");
    expect(result.value).toBeCloseTo(4.23);
  });

  it("converts cups to metric volume (ml)", () => {
    const result = convertCups(1, 120, "Volume", "Metric");
    expect(result.value).toBe(250);
  });

  it("converts cups to imperial volume (fl oz)", () => {
    const result = convertCups(1, 120, "Volume", "Imperial");
    expect(result.value).toBeCloseTo(8.33);
  });

  it("returns empty object for unknown cup type", () => {
    expect(convertCups(1, 120, "Unknown", "Metric")).toEqual({});
  });
});

describe("formatValue", () => {
  it.each([
    [0.5, "quantity", "½"],
    [1.5, "lb", "1½"],
    [0.375, "cup", "⅜"],
    [0.1665, "cup", "⅙"],
    [0.33, "cup", "⅓"],
    [0.999, "cup", "1"],
    [1.332, "cup", "1⅓"],
    [2, "tsp", "2"],
    [2.2, "lb", "2.2"],
    [0.49, "oz", "0.49"],
    [4.41, "oz", "4.4"],
    [62.5, "g", "63"],
    [2.5, "g", "2.5"],
  ])("shows %s %s as %s", (value, unit, expected) => {
    expect(formatValue(value, unit)).toBe(expected);
  });

  it("shows nothing for a missing value", () => {
    expect(formatValue(undefined, "to-taste")).toBe("");
  });
});

describe("filterAmounts", () => {
  const amounts = [
    { unit: "cup", standard: "Metric", value: 250 },
    { unit: "cup", standard: "Imperial", value: 8 },
    { unit: "tbsp", standard: "Metric", value: 15 },
  ];

  it("filters by single key", () => {
    expect(filterAmounts(amounts, { unit: "tbsp" })).toEqual({
      unit: "tbsp",
      standard: "Metric",
      value: 15,
    });
  });

  it("filters by multiple keys", () => {
    expect(filterAmounts(amounts, { unit: "cup", standard: "Imperial" })).toEqual({
      unit: "cup",
      standard: "Imperial",
      value: 8,
    });
  });

  it("returns empty object when no match", () => {
    expect(filterAmounts(amounts, { unit: "kg" })).toEqual({});
  });

  it("returns empty object for empty array", () => {
    expect(filterAmounts([], { unit: "cup" })).toEqual({});
  });
});
