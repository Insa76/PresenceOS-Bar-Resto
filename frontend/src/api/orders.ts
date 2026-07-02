import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchOrders() {
  const response =
    await axios.get(
      `${API_URL}/orders`
    );

  return response.data;
}

export async function updateOrderStatus(
  orderId: string,
  status: string
) {
  const response =
    await axios.patch(
      `${API_URL}/orders/${orderId}/status`,
      {
        status,
      }
    );

  return response.data;
}

export async function createOrder(
  payload: {
    venueId: string;
    zoneId?: string;
    sessionId?: string;
    promotionName?: string;
    promotionDiscount?: number;

    items: {
      name: string;
      quantity: number;
      unitPrice: number;
    }[];
  }
) {
  const response =
    await axios.post(
      `${API_URL}/orders`,
      payload
    );

  return response.data;
}

export async function fetchOrder(
  orderId: string
) {
  const response =
    await axios.get(
      `${API_URL}/orders/${orderId}`
    );

  return response.data;
}