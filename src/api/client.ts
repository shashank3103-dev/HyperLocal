import axios from "axios";
import Config from "react-native-config";
import { store } from "@store/index";

const api = axios.create({ baseURL: Config.API_BASE_URL, timeout: 20000 });

api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
api.interceptors.response.use(
  (r) => r,
  async (error) => {
    // TODO: implement refresh-token flow here if needed
    return Promise.reject(error);
  }
);

export default api;
