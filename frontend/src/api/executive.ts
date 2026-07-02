import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchExecutiveData() {

  const [
    dashboard,
    metrics,
    analytics,
  ] = await Promise.all([

    axios.get(
      `${API_URL}/dashboard`
    ),

    axios.get(
      `${API_URL}/orders/metrics`
    ),

    axios.get(
      `${API_URL}/analytics/commercial`
    ),
  ]);

  return {
    dashboard:
      dashboard.data,

    metrics:
      metrics.data,

    analytics:
      analytics.data,
  };
}