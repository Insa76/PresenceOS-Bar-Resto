import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchCommercialAnalytics() {

  const response =
    await axios.get(
      `${API_URL}/analytics/commercial`
    );

  return response.data;
}