import { VenueAlertMute } from "../types/alerts";

import { API_URL }
from "../config/api";

export async function fetchAlerts(window: string) {
  const res = await fetch(
    `${API_URL}/analytics/alerts?window=${window}`
  );
  return res.json();
}

export async function fetchVenueMutes(
  venueId: string
): Promise<VenueAlertMute[]> {
  const res = await fetch(
    `http://localhost:3005/alerts/mutes?venueId=${venueId}`
  );

  if (!res.ok) {
    throw new Error("Error loading mute schedules");
  }

  return res.json();
}

export async function updateVenueMute(
  mute: VenueAlertMute
) {
  const res = await fetch(
    `http://localhost:3005/alerts/mutes/${mute.id}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mute),
    }
  );

  if (!res.ok) {
    throw new Error("Error updating mute");
  }

  return res.json();
}