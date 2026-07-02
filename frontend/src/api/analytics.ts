import { API_URL }
from "../config/api";

export async function fetchOverview(window: string) {
  const res = await fetch(
    `${API_URL}/analytics/overview?window=${window}`
  );
  return res.json();
}

export async function fetchZones(window: string) {
  const res = await fetch(
    `${API_URL}/analytics/zones?window=${window}`
  );
  return res.json();
}
