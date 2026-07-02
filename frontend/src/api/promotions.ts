import axios from "axios";

import { API_URL }
from "../config/api";

export async function getActivePromotions() {

  const response =
    await axios.get(
      `${API_URL}/promotions/active`
    );

  return response.data;

}