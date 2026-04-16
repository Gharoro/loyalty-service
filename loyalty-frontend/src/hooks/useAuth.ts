import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { api } from "../mock/api";
import { useAuthStore } from "../store/useAuthStore";

export const useAuth = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);

  const loginMutation = useMutation({
    mutationFn: api.login,
    onSuccess: (data) => {
      setAuth(data.user);
      localStorage.setItem("loyalty_user_id", data.user.id);
      
      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    },
  });

  const handleLogout = () => {
    logout();
    localStorage.removeItem("loyalty_user_id");
    navigate("/");
  };

  return {
    login: loginMutation.mutate,
    isLoading: loginMutation.isPending,
    isError: loginMutation.isError,
    error: loginMutation.error,
    logout: handleLogout,
  };
};
