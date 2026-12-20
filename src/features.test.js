import { describe, it, expect, vi, afterEach } from "vitest";
import { formatCountdown } from "./features.js";

describe("Daily Special Countdown", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("should format 2 hours and 5 minutes correctly", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-20T12:00:00"));

    const now = Date.now();
    const endTime = now + (2 * 60 + 5) * 60 * 1000;

    expect(formatCountdown(endTime, now)).toBe("2 h 5 min");
  });

  it("should show under 1 min when less than 60 seconds remain", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-20T12:00:00"));

    const now = Date.now();
    const endTime = now + 30000;

    expect(formatCountdown(endTime, now)).toBe("under 1 min");
  });

  it("should show Ended when countdown has expired", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-20T12:00:00"));

    const now = Date.now();
    const endTime = now - 1000;

    expect(formatCountdown(endTime, now)).toBe("Ended");
  });
});
