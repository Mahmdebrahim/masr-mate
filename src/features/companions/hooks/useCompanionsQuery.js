import { useFetch } from "../../../hooks/useCustomQuery";

const buildParams = (filters) => {
  const params = {};

  if (filters.minRating) params.MinRating = filters.minRating;
  if (filters.maxHourlyRate) params.MaxHourlyRate = filters.maxHourlyRate;
  if (filters.language) params.LanguageName = filters.language;
  if (filters.city) params.CityName = filters.city;
  if (filters.page) params.page = filters.page;

  return params;
};

//* Fetch companions (Local)
export const useCompanions = (filters, enabled = true) => {
  const params = buildParams(filters);

  return useFetch(
    ["companions", params],
    "/api/Companion/Filters",
    { params },
    { enabled },
  );
};

//* Fetch tour guides (Licensed)
export const useTourGuides = (filters, enabled = true) => {
  const params = buildParams(filters);

  return useFetch(
    ["tourGuides", params],
    "/api/TourGuide/Filters",
    { params },
    { enabled },
  );
};