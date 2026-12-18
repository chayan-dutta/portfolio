import axios from "axios"

const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
});


// Request Interceptor
apiClient.interceptors.request.use((config) => {
  console.log("Request is being sent");

  return config;
});

export default apiClient;