import axios from "axios";

import { API_URL }
from "../config/api";

export async function fetchOperationsBoard() {

  const response =
    await axios.get(
      `${API_URL}/operations/board`
    );

  return response.data;

}

export async function fetchServiceBoard() {

  const { data } =
    await axios.get(
      `${API_URL}/operations/service`
    );

  return data;

}

export async function fetchTablesLive() {

  const response =
    await axios.get(
      `${API_URL}/operations/tables-live`
    );

  return response.data;

}