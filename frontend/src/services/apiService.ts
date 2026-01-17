import type { Entry, EntryInput } from "../types/entry";

const API_BASE = import.meta.env.VITE_API_URL || "";

async function handleResponse(response: Response) {
  if (response.ok) {
    return response.json();
  }

  const data = await response.json().catch(() => null);
  const message = data?.message || "Request failed.";
  throw new Error(message);
}

async function fetchEntries(): Promise<Entry[]> {
  const response = await fetch(`${API_BASE}/entries`);
  return handleResponse(response);
}

async function createEntry(payload: EntryInput): Promise<Entry> {
  const response = await fetch(`${API_BASE}/entries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return handleResponse(response);
}

export { fetchEntries, createEntry };
