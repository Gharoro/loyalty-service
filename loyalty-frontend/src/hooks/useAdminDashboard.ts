import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";

export const useAdminDashboard = (page: number = 1) => {
  return useQuery({
    queryKey: ["adminDashboard", page],
    queryFn: () => api.getAdminDashboard(page),
  });
};
