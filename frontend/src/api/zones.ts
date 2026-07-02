import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchZones() {
  const response =
    await axios.get(
      `${API_URL}/zones`
    );

  return response.data;
}

export async function updateZoneStatus(
  zoneId: string,
  status: string
) {
  const response =
    await axios.patch(
      `${API_URL}/zones/${zoneId}/status`,
      {
        status,
      }
    );

  return response.data;
}

export async function fetchZoneMetrics() {
  const response =
    await axios.get(
      "http://localhost:3005/zones/metrics"
    );

  return response.data;
}

export async function fetchZone(
  zoneId: string
) {
  const response =
    await axios.get(
      `${API_URL}/zones/${zoneId}`
    );

  return response.data;
}