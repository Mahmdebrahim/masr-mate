import { useQueryClient } from "@tanstack/react-query"; // استيراد مهم
import { useFetch, useMutate } from "../../../hooks/useCustomQuery";
import { useAuthStore } from "../../../shared/store/authStore";

export const useProfile = ({ enabled }) => {
  const{role} = useAuthStore()
  const userId = useAuthStore((s) => s.user?.userId);

  return useFetch(
    ["profile", "tourist", userId],
    "api/Profile/GetProfileTourist",
    undefined,
    {
      enabled: !!userId && role == "Tourist" && enabled,
    },
  );
};

export const useUpdateProfile = (options = {}) => {
  return useMutate(options);
};

export const useLastBooking = (touristId) => {
  return useFetch(
    ["booking", "last", touristId],
    `api/Booking/GetAllBookingForTourist/${touristId}`,
    undefined,
    { enabled: !!touristId },
  );
};

export const useAddReview = (options = {}) => {
  return useMutate(options);
};

export const useUpdateBooking = () => {
  const queryClient = useQueryClient();

  return useMutate({
    onSuccess: () => {
      queryClient.invalidateQueries(["booking"]);
      queryClient.invalidateQueries(["profile"]);
    },
  });
};
