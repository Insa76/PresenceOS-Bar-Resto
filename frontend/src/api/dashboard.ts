import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchDashboard() {
  const response =
    await axios.get(
      `${API_URL}/dashboard`
    );

  return response.data;
}