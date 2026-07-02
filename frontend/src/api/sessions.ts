import axios from "axios";

import { API_URL }
from "../config/api";

export async function createSession(
  zoneId: string
) {
  const response =
    await axios.post(
      `${API_URL}/sessions`,
      {
        zoneId,
      }
    );

  return response.data;
}

export async function fetchActiveSessions() {
  const response =
    await axios.get(
      `${API_URL}/sessions/active`
    );

  return response.data;
}

export async function finishSession(
  sessionId: string
) {
  const response =
    await axios.patch(
      `${API_URL}/sessions/${sessionId}/finish`
    );

  return response.data;
}

export async function fetchSession(
  sessionId: string
) {

  const response =
    await axios.get(
      `${API_URL}/sessions/${sessionId}`
    );

  return response.data;

}

export async function openSession(
  zoneId: string
) {

  const response =
    await axios.post(

      `${API_URL}/sessions/open`,

      {

        zoneId,

      }

    );

  return response.data;

}