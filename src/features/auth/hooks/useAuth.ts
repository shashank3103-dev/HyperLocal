import { useState } from "react";
import { useAppDispatch } from "@store/index";
import { setCredentials } from "@store/slices/authSlice";
import { loginService, LoginDto } from "../services/authService";

export function useAuth() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (payload: LoginDto) => {
    setLoading(true);
    setError(null);
    try {
      const res = await loginService(payload);
      dispatch(setCredentials(res));
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError(String(e));
      }
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, error };
}
