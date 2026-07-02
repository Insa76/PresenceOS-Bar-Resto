import axios from "axios";

import { API_URL }
from "../config/api";

export async function createCommercialAction(
  data: {
    title: string;
    reason?: string;

    customerTitle?: string;
    customerMessage?: string;

    message?: string;

    priority: string;
  }
) {
  const response =
    await axios.post(
      `${API_URL}/commercial-actions`,
      data
    );

  return response.data;
}

export async function getCommercialActions() {
  const response =
    await axios.get(
      `${API_URL}/commercial-actions`
    );

  return response.data;
}

export async function getActiveCommercialActions() {
  const response =
    await axios.get(
      `${API_URL}/commercial-actions/active`
    );

  return response.data;
}

export async function activateCommercialAction(
  id: string
) {
  const response =
    await axios.post(
      `${API_URL}/commercial-actions/${id}/activate`
    );

  return response.data;
}