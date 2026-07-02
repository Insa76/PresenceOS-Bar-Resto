import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchManagerBrief() {

  const response =
    await axios.get(
      `${API_URL}/manager/brief`
    );

  return response.data;
}