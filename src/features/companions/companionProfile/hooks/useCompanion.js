import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api as axiosInstance } from "../../../../shared/services/api";
import { useMutate } from "../../../../hooks/useCustomQuery";
import { useSearchParams } from "react-router-dom";

export const useCompanionDetails = (id) => {
  const [searchParams] = useSearchParams();

  const isCompanion = searchParams.get("isCompanion") === "true";
  const hasRole = searchParams.has("isCompanion"); 

  return useQuery({
    queryKey: ["companionOrGuide", id, isCompanion],
    queryFn: async () => {
      if (!id || !hasRole) return null;

      if (hasRole) {
        const url = isCompanion
          ? `api/Companion/GetCompanionById/${id}`
          : `api/TourGuide/GetTourGuideById/${id}`;

        const res = await axiosInstance.get(url);
        if (res.data?.isSuccess && res.data?.data) {
          return {
            ...res.data,
            profileType: isCompanion ? "companion" : "guide",
          };
        }
        // return null;
      }
    },
    enabled: !!id,
    retry: false,
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();

  return useMutate({
    onSuccess: (data) => {
      queryClient.invalidateQueries(["profile"]);
      queryClient.invalidateQueries(["booking"]);
      return data; 
    },
  });
};