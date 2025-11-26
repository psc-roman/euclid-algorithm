import { describe, it, expect } from "bun:test";

import { euclideanAlgorithm } from "../src";

describe("euclidAlgorithm", () => {
  it("should work correctly", () => {
    expect(euclideanAlgorithm(5, 8)).toBe(1);
    expect(euclideanAlgorithm(144, 233)).toBe(1);
    expect(euclideanAlgorithm(999, 997)).toBe(1);
    expect(euclideanAlgorithm(987, 610)).toBe(1);
  });
});
