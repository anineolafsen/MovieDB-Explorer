import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getOrCreateUserId } from "../lib/user";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    clear: () => {
      store = {};
    },
  };
})();

beforeEach(() => {
  Object.defineProperty(window, "localStorage", {
    value: localStorageMock,
    writable: true,
  });
  localStorageMock.clear();
});

afterEach(() => {
  localStorageMock.clear();
});

describe("user utilities", () => {
  describe("getOrCreateUserId", () => {
    it("generates a new user ID when none exists", () => {
      const userId = getOrCreateUserId();

      expect(userId).toBeTruthy();
      expect(typeof userId).toBe("string");
      expect(userId.length).toBeGreaterThan(0);
    });

    it("stores the generated user ID in localStorage", () => {
      const userId = getOrCreateUserId();

      expect(localStorageMock.getItem("movie_app_user_id")).toBe(userId);
    });

    it("returns the same user ID on subsequent calls", () => {
      const userId1 = getOrCreateUserId();
      const userId2 = getOrCreateUserId();

      expect(userId1).toBe(userId2);
    });

    it("retrieves existing user ID from localStorage", () => {
      const existingId = "test-user-123";
      localStorageMock.setItem("movie_app_user_id", existingId);

      const userId = getOrCreateUserId();

      expect(userId).toBe(existingId);
    });

    it("generates different IDs for different calls when storage is cleared", () => {
      const userId1 = getOrCreateUserId();
      localStorageMock.clear();
      const userId2 = getOrCreateUserId();

      expect(userId1).not.toBe(userId2);
    });

    it("generates a valid ID format", () => {
      const userId = getOrCreateUserId();

      // Should be a non-empty string (either UUID or fallback format)
      expect(typeof userId).toBe("string");
      expect(userId.length).toBeGreaterThan(10);
    });
  });
});
