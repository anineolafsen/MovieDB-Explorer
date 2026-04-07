import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { graphqlRequest } from "../lib/graphql";

// Mock fetch globally
const mockFetch = vi.fn();
global.fetch = mockFetch;

// Mock environment variable
const originalEnv = import.meta.env.VITE_API_URL;

beforeEach(() => {
  mockFetch.mockClear();
  import.meta.env.VITE_API_URL = "http://localhost:4000/graphql";
});

afterEach(() => {
  import.meta.env.VITE_API_URL = originalEnv;
});

describe("graphqlRequest", () => {
  it("makes a POST request to the API URL", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { result: "success" } }),
    });

    await graphqlRequest("query { test }", { id: 1 });

    expect(mockFetch).toHaveBeenCalledWith(
      "http://localhost:4000/graphql",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })
    );
  });

  it("sends query and variables in request body", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { result: "success" } }),
    });

    const query = "query GetMovie($id: ID!) { movie(id: $id) { title } }";
    const variables = { id: "123" };

    await graphqlRequest(query, variables);

    const callArg = mockFetch.mock.calls[0][1];
    const body = JSON.parse(callArg.body);

    expect(body.query).toBe(query);
    expect(body.variables).toEqual(variables);
  });

  it("returns data from successful response", async () => {
    const mockData = { movies: [{ id: 1, title: "Test Movie" }] };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: mockData }),
    });

    const result = await graphqlRequest<typeof mockData>("query { movies }");

    expect(result).toEqual(mockData);
  });

  it("throws error when VITE_API_URL is not set", async () => {
    import.meta.env.VITE_API_URL = "";

    await expect(graphqlRequest("query { test }")).rejects.toThrow(
      /VITE_API_URL/
    );
  });

  it("throws error on HTTP error response", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ errors: [{ message: "Server error" }] }),
    });

    await expect(graphqlRequest("query { test }")).rejects.toThrow(
      "Server error"
    );
  });

  it("throws error when GraphQL returns errors", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: null,
        errors: [{ message: "Query failed" }],
      }),
    });

    await expect(graphqlRequest("query { test }")).rejects.toThrow(
      "Query failed"
    );
  });

  it("handles network errors gracefully", async () => {
    mockFetch.mockRejectedValueOnce(new Error("Network error"));

    await expect(graphqlRequest("query { test }")).rejects.toThrow(
      "Network error"
    );
  });

  it("works without variables parameter", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { result: "success" } }),
    });

    await graphqlRequest("query { test }");

    const callArg = mockFetch.mock.calls[0][1];
    const body = JSON.parse(callArg.body);

    expect(body.query).toBe("query { test }");
    expect(body.variables).toBeUndefined();
  });

  it("handles non-JSON response body", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => {
        throw new Error("Not JSON");
      },
      text: async () => "Internal Server Error",
    });

    await expect(graphqlRequest("query { test }")).rejects.toThrow(
      "Internal Server Error"
    );
  });
});
