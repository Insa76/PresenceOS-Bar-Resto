import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchBrief() {

  const response =
    await axios.get(
      `${API_URL}/intelligence/brief`
    );

  return response.data;
}

export async function fetchScore() {

  const response =
    await axios.get(
      `${API_URL}/intelligence/score `
    );

  return response.data;
}

export async function fetchRecommendations() {

  const response =
    await axios.get(
      `${API_URL}/intelligence/recommendations `
    );

  return response.data;
}