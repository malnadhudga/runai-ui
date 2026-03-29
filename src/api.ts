import axios from "axios";
import { auth } from "./firebase";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080",
});

// Attach Firebase ID token to every request automatically
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface UserProfile {
  id: number;
  firebase_id: string;
  name: string | null;
  email: string | null;
  points_remaining: number;
  add_on_remaining: number;
  current_plan_id: number | null;
  current_plan_expires_at: string | null;
  created_at: string;
}

export async function loginToBackend(idToken: string): Promise<UserProfile> {
  const { data } = await api.post<UserProfile>("/auth/login", { id_token: idToken });
  return data;
}

export async function getMe(): Promise<UserProfile> {
  const { data } = await api.get<UserProfile>("/auth/me");
  return data;
}

export default api;
