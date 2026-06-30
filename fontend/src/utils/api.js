import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

const apiClient = axios.create({
   baseURL: API_BASE_URL,
   headers: {
      "Content-Type": "application/json",
   },
});

export async function sendMessage(message) {
   const response = await apiClient.post("/completion", {
      messages: message,
   });
   return response.data;
}
