import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const BaseUrl = import.meta.env.VITE_API_BASE_URL;

const BASE = `${BaseUrl}/api/Dashboard`;
const fetcher = (url) => axios.get(url).then((r) => r.data);

export const useStats = () =>
  useQuery({
    queryKey: ["dash-stats"],
    queryFn: () => fetcher(`${BASE}/DashboardStats`),
  });
export const useBookings = () =>
  useQuery({
    queryKey: ["dash-bookings"],
    queryFn: () => fetcher(`${BASE}/MonthlyBookings`),
  });
export const useCities = () =>
  useQuery({
    queryKey: ["dash-cities"],
    queryFn: () => fetcher(`${BASE}/TopCities`),
  });
export const useAICategories = () =>
  useQuery({
    queryKey: ["dash-ai"],
    queryFn: () => fetcher(`${BASE}/TopAiCategories`),
  });



