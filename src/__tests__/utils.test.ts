import { describe, it, expect } from "vitest";
import { cn, uid, formatCompact, debounce, throttle, deepClone, pick, omit, safeJsonParse, capitalize, sleep } from "../lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible");
  });

  it("handles undefined and null", () => {
    expect(cn("base", undefined, null)).toBe("base");
  });
});

describe("uid", () => {
  it("generates unique ids", () => {
    const ids = new Set(Array.from({ length: 100 }, () => uid()));
    expect(ids.size).toBe(100);
  });

  it("returns a non-empty string", () => {
    const id = uid();
    expect(id.length).toBeGreaterThan(0);
  });
});

describe("formatCompact", () => {
  it("formats small numbers", () => {
    expect(formatCompact(42)).toBe("42");
  });

  it("formats thousands", () => {
    expect(formatCompact(1500)).toBe("1.5K");
  });

  it("formats millions", () => {
    expect(formatCompact(3500000)).toBe("3.5M");
  });

  it("formats billions", () => {
    expect(formatCompact(1200000000)).toBe("1.2B");
  });

  it("handles negative numbers", () => {
    expect(formatCompact(-1500)).toBe("-1.5K");
  });
});

describe("debounce", () => {
  it("delays function execution", async () => {
    let count = 0;
    const fn = debounce(() => { count++; }, 50);
    fn();
    fn();
    fn();
    expect(count).toBe(0);
    await new Promise((r) => setTimeout(r, 100));
    expect(count).toBe(1);
  });
});

describe("throttle", () => {
  it("limits function execution rate", async () => {
    let count = 0;
    const fn = throttle(() => { count++; }, 50);
    fn();
    fn();
    fn();
    expect(count).toBe(1);
    await new Promise((r) => setTimeout(r, 100));
    fn();
    expect(count).toBe(2);
  });
});

describe("deepClone", () => {
  it("creates a deep copy of an object", () => {
    const original = { a: 1, b: { c: 2 } };
    const cloned = deepClone(original);
    expect(cloned).toEqual(original);
    expect(cloned).not.toBe(original);
    expect(cloned.b).not.toBe(original.b);
  });
});

describe("pick", () => {
  it("picks specified keys", () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(pick(obj, ["a", "c"])).toEqual({ a: 1, c: 3 });
  });
});

describe("omit", () => {
  it("omits specified keys", () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(omit(obj, ["b"])).toEqual({ a: 1, c: 3 });
  });
});

describe("safeJsonParse", () => {
  it("parses valid JSON", () => {
    expect(safeJsonParse('{"a":1}', {})).toEqual({ a: 1 });
  });

  it("returns fallback for invalid JSON", () => {
    const fallback = { default: true };
    expect(safeJsonParse("invalid", fallback)).toBe(fallback);
  });
});

describe("capitalize", () => {
  it("capitalizes first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("handles empty string", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("sleep", () => {
  it("resolves after specified time", async () => {
    const start = Date.now();
    await sleep(50);
    expect(Date.now() - start).toBeGreaterThanOrEqual(40);
  });
});
