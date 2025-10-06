import axios from "axios";

const API_URL = "http://127.0.0.1:5000/companies";

export const getCompanies = async (filters = {}) => {
  let url = API_URL;

  if (Object.keys(filters).length > 0) {
    const params = new URLSearchParams(filters);
    url += `?${params.toString()}`;
  }

  const response = await axios.get(url);
  return response.data;
};
