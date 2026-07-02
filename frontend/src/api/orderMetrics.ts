import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchOrderMetrics() {

  const response =
    await axios.get(
      `${API_URL}/orders/metrics`
    );

  return response.data;
}