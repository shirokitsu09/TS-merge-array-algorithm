import { describe, expect, it } from "vitest";
import { merge } from "../src/merge";

function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function randomInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function buildAscendingArray(rng: () => number, length: number): number[] {
  const result: number[] = [];
  let current = randomInt(rng, 0, 5);

  for (let i = 0; i < length; i += 1) {
    current += randomInt(rng, 0, 3);
    result.push(current);
  }

  return result;
}

function buildDescendingArray(rng: () => number, length: number): number[] {
  const ascending = buildAscendingArray(rng, length);
  const result: number[] = [];

  for (let i = ascending.length - 1; i >= 0; i -= 1) {
    result.push(ascending[i]);
  }

  return result;
}

function expectedWithCounting(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const allValues = [...collection_1, ...collection_2, ...collection_3];
  if (allValues.length === 0) {
    return [];
  }

  let maxValue = 0;
  for (const value of allValues) {
    if (value > maxValue) {
      maxValue = value;
    }
  }

  const counts = new Array<number>(maxValue + 1).fill(0);
  for (const value of allValues) {
    counts[value] += 1;
  }

  const expected: number[] = [];
  for (let value = 0; value < counts.length; value += 1) {
    for (let c = 0; c < counts[value]; c += 1) {
      expected.push(value);
    }
  }

  return expected;
}

describe("merge", () => {
  it("merges 3 collections into ascending order", () => {
    const collection_1 = [1, 4, 8];
    const collection_2 = [10, 7, 5, 2];
    const collection_3 = [0, 3, 6, 9];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
    ]);
  });

  it("keeps duplicated values", () => {
    const collection_1 = [1, 2, 2];
    const collection_2 = [5, 2, 2, 0];
    const collection_3 = [2, 2, 3];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 1, 2, 2, 2, 2, 2, 2, 3, 5
    ]);
  });

  it("supports empty collection(s)", () => {
    expect(merge([], [5, 3, 1], [2, 4, 6])).toEqual([1, 2, 3, 4, 5, 6]);
    expect(merge([], [], [])).toEqual([]);
  });

  it("passes randomized cases", () => {
    const rng = createRng(20260504);
    const cases = 200;

    for (let i = 0; i < cases; i += 1) {
      const length1 = randomInt(rng, 0, 30);
      const length2 = randomInt(rng, 0, 30);
      const length3 = randomInt(rng, 0, 30);

      const collection_1 = buildAscendingArray(rng, length1);
      const collection_2 = buildDescendingArray(rng, length2);
      const collection_3 = buildAscendingArray(rng, length3);

      const actual = merge(collection_1, collection_2, collection_3);
      const expected = expectedWithCounting(collection_1, collection_2, collection_3);

      expect(actual).toEqual(expected);
    }
  });
});
