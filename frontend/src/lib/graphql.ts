
import { getAuthToken } from "./authStore";


// Function for making GraphQL requests to backend
//
//  parameter T:
//    a generic type representing the expected shape of the response data
//
//  usage:
//    used in React components to fetch data from the GraphQL API
// 
//  returns:
//    a Promise that resolves to data of type T
//
export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const url = import.meta.env.VITE_API_URL;

  if (!url) {
    throw new Error("VITE_API_URL er ikke satt (sjekk frontend/.env og restart Vite)");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  const token = getAuthToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
  });

  // Try to parse body as JSON, otherwise get plain text
  let payload: any = null;
  let text: string | undefined;
  try {
    payload = await res.json();
  } catch {
    try {
      text = await res.text();
    } catch { /* noop */ }
  }

  if (!res.ok) {
    const message =
      payload?.errors?.[0]?.message ||
      text ||
      `GraphQL HTTP ${res.status}`;
    throw new Error(message);
  }

  if (payload?.errors?.length) {
    throw new Error(payload.errors[0].message ?? "GraphQL-error");
  }

  return payload.data as T;
}
