import { API_URL }
from "../config/api";

export async function fetchInsights(window: string) {
  const res = await fetch(
  `${API_URL}/insights?window=${window}`
);

  if (!res.ok) {
    throw new Error("Failed to fetch insights");
  }

  return res.json();
}
