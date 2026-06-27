import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../shared/services/api";

// ====================== GET Request ======================
export const useFetch = (queryKey, url, config, options = {}) => {
  return useQuery({
    queryKey,
    queryFn: async () => {
      if (!url) throw new Error("URL is required for useFetch");

      const { data } = await axiosInstance.get(url, config);
      return data;
    },
    retry: 2,
    staleTime: 5 * 60 * 1000,

    enabled: !!url && options.enabled !== false,

    ...options,
  });
};

// ====================== POST / PUT / DELETE ======================
export const useMutate = (options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ method = "post", url, data = {} }) => {
      const safeMethod = method.toLowerCase();

      if (typeof axiosInstance[safeMethod] !== "function") {
        throw new Error(`Invalid HTTP method: ${method}`);
      }

      const response = await axiosInstance[safeMethod](url, data);

      return response;
    },

    onSuccess: (response, variables) => {
      if (variables.invalidate) {
        variables.invalidate.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: key });
        });
      }

      options.onSuccess?.(response, variables);
    },

    onError: (error) => {
      console.error("API Error:", error.data || error.message);
      options.onError?.(error);
    },
  });
};
