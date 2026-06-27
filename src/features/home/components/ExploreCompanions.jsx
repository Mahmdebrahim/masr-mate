import { useState } from "react";
import CompanionCard from "../../../shared/components/ui/CompanionCard";
import Button from "../../../shared/components/ui/Button";
import SkeletonCard from "../../../shared/components/Skeletons/SkeletonCard";
import { useNavigate } from "react-router-dom";
import {
  useCompanions,
  useTourGuides,
} from "../../companions/hooks/useCompanionsQuery";

export default function ExploreCompanions() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    type: "TourGuide",
    page: 1,
    MinRating: 4.5,
  });
  const isCompanion = filters.type === "Companion";

  const companionsQuery = useCompanions(filters, isCompanion);
  const tourGuidesQuery = useTourGuides(filters, !isCompanion);

  const activeQuery = isCompanion ? companionsQuery : tourGuidesQuery;
  const { data, isLoading, isError, error } = activeQuery;
  console.log("data", data);

  const handleFilterChange = (name, value) => {
    if (name === "type") {
      setFilters({
        type: value,
        page: 1,
      });
      return;
    }
  };

  const extractList = (d) => {
    if (!d) return [];
    if (Array.isArray(d)) return d;
    if (Array.isArray(d.data?.items)) return d.data.items;
    if (Array.isArray(d.data)) return d.data;
    if (Array.isArray(d.items)) return d.items;
    return [];
  };

  const normalizeItem = (item, type) => ({
    id: item.userId,
    name: item.fullName,
    image: item.imageUrl,
    rating: item.rating,
    reviews: item.reviewsNumber,
    experience: item.yearsExperience,
    price: item.hourlyRate,
    description: item.aboutMe,
    languages: item.languageName ? [item.languageName] : [],
    city: item.cityName,
    isCompanion: type === "Companion",
  });

  const companions = extractList(data).map((item) =>
    normalizeItem(item, filters.type),
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 w-full">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#003366]">
              Explore companions
            </h2>
            <p className="text-gray-500 mt-2 text-lg">
              Discover local experts and licensed guides for your next
              adventure.
            </p>
          </div>
          <div className="flex-1 max-w-md text-gray-500 text-sm md:text-base">
            All-inclusive vacations and flights to the Caribbean, Indonesian,
            and more than 1,300 destinations worldwide. Let's explore now.
          </div>
        </div>

        {/* Filters Area */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-2">
          <div className="flex flex-wrap items-center gap-3">
            {[
              { value: "Companion", label: "Local" },
              { value: "TourGuide", label: "Licensed" },
            ].map(({ value, label }) => (
              <Button
                variant={filters.type === value ? "primary" : "ghost"}
                size="sm"
                className="rounded-full"
                key={value}
                onClick={() => handleFilterChange("type", value)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {companions.slice(1, 5).map((comp) => (
            <CompanionCard
              className="basis-auto! max-w-full! m-0"
              key={comp.id}
              {...comp}
            />
          ))}

          {isLoading && (
            <>
              {[...Array(4)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </>
          )}
        </div>
        {isError && (
          <div className="flex items-center justify-center p-4">
            <div className=" p-8 md:p-12 text-center max-w-lg w-full animate-fadeIn">
              {/* Title & Message */}
              <h3 className="text-2xl font-black text-[#003366] mb-3">
                Oops! Something went wrong
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                {"Failed to load companions"}
              </p>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            className="rounded-full px-8 py-3 font-medium border-gray-300 text-gray-700"
            onClick={() => {
              window.scrollTo(0, 0);
              navigate("/companions");
            }}
          >
            Show more
          </Button>
        </div>
      </div>
    </section>
  );
}
