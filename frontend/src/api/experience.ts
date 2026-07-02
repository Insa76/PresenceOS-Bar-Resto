import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchActiveExperiences() {

  const response =
    await axios.get(
      `${API_URL}/experience/active`
    );

  return response.data;

}

export async function fetchExperience(
  experienceId: string
) {

  const response =
    await axios.get(
      `${API_URL}/experience/${experienceId}`
    );

  return response.data;

}

export async function requestBill(
  sessionId: string
) {

  const response =
    await axios.post(
      `${API_URL}/experience/${sessionId}/request-bill`
    );

  return response.data;

}

export async function closeExperience(
  sessionId: string
) {

  const response =
    await axios.post(
      `${API_URL}/experience/${sessionId}/close`
    );

  return response.data;

}