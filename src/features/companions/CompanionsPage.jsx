import { useState, useEffect } from "react";
import { ChevronDown, Filter, AlertTriangle, Users } from "lucide-react";
import CompanionSidebar from "./components/CompanionSidebar";
import CompanionCard from "../../shared/components/ui/CompanionCard";
import { useCompanions, useTourGuides } from "./hooks/useCompanionsQuery";
import Button from "../../shared/components/ui/Button";
import SkeletonCard from "../../shared/components/Skeletons/SkeletonCard";

// ─── Initial filter state ───
const INITIAL_FILTERS = {
  type: "TourGuide",
  maxHourlyRate: 25,
  minRating: null,
  language: "",
  city: "",
  page: 1,
};

// ─── Map API response fields to CompanionCard props ───
const normalizeItem = (item, type) => ({
  id: item.userId,
  name: item.fullName,
  image: item.imageUrl,
  rating: item.rating,
  reviewsCount: item.reviewsNumber,
  experience: item.yearsExperience,
  price: item.hourlyRate,
  description: item.aboutMe,
  languages: item.languageName ? [item.languageName] : [],
  city: item.cityName,
  isCompanion: type === "Companion",
});

// ─── Main Page ───
const CompanionsPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(INITIAL_FILTERS);

  // Determine which API to call based on type
  const isCompanion = appliedFilters.type === "Companion";

  const companionsQuery = useCompanions(appliedFilters, isCompanion);
  const tourGuidesQuery = useTourGuides(appliedFilters, !isCompanion);

  const activeQuery = isCompanion ? companionsQuery : tourGuidesQuery;
  const { data, isLoading, isError, error } = activeQuery;

  // stop scrolling
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSidebarOpen]);

  // Normalize API data — handle all response shapes from the server
  const extractList = (d) => {
    if (!d) return [];
    if (Array.isArray(d)) return d;
    if (Array.isArray(d.data?.items)) return d.data.items;
    if (Array.isArray(d.data)) return d.data;
    if (Array.isArray(d.items)) return d.items;
    return [];
  };
  const companions = extractList(data).map((item) =>
    normalizeItem(item, appliedFilters.type),
  );

  console.log(companions);

  // When type changes → reset price slider to correct range
  const handleFilterChange = (name, value) => {
    if (name === "reset") {
      setFilters(INITIAL_FILTERS);
      return;
    }
    if (name === "type") {
      setFilters({
        ...INITIAL_FILTERS,
        type: value,
        maxHourlyRate: value === "Companion" ? 15 : 25,
        page: 1,
      });
      setAppliedFilters({ ...filters, page: 1 });
      return;
    }
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Apply filters (send to API)
  const handleApplyFilters = () => {
    setAppliedFilters({ ...filters, page: 1 });
    setIsSidebarOpen(false);
  };

  // Auto-apply on desktop (debounce-like via useEffect)
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppliedFilters({ ...filters, page: appliedFilters.page });
    }, 600);
    return () => clearTimeout(timer);
  }, [
    filters.maxHourlyRate,
    filters.minRating,
    filters.language,
    filters.city,
    filters.page,
    filters.type,
  ]);

  // Immediate apply for type change
  useEffect(() => {
    setAppliedFilters((prev) => ({
      ...prev,
      type: filters.type,
      maxHourlyRate: filters.maxHourlyRate,
      page: 1,
    }));
  }, [filters.type]);

  const typeLabel = isCompanion ? "Local Companions" : "Licensed Tour Guides";

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 lg:px-16 relative">
      {/* ── Page Header ── */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Find your perfect companion
            </h1>
            <p className="text-gray-500 text-sm md:text-base">
              Discover local experts and licensed guides for your next
              adventure.
            </p>
          </div>
        </div>
        {/* Mobile Filter Toggle */}
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-700 shadow-sm hover:bg-gray-50 transition-all mt-10"
        >
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* ── Sidebar (Desktop always visible, Mobile drawer) ── */}
        <div
          className={`
            fixed inset-0 z-50 lg:relative lg:inset-auto lg:z-0 lg:block
            ${isSidebarOpen ? "block" : "hidden"}
          `}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Drawer content */}
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto shadow-2xl lg:p-0 lg:w-auto lg:bg-transparent lg:static lg:overflow-visible lg:shadow-none">
            <CompanionSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClose={() => setIsSidebarOpen(false)}
            />

            {/* Mobile Apply Button */}
            <div className="mt-8 lg:hidden">
              <Button
                variant="primary"
                onClick={handleApplyFilters}
                className="w-full py-3 rounded-xl font-bold text-sm"
              >
                Apply Filters
              </Button>
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <main className="flex-1 min-w-0">
          {/* Top bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-base font-bold text-gray-900">
                {isLoading ? (
                  <span className="text-gray-400">Loading {typeLabel}...</span>
                ) : (
                  <>
                    Showing{" "}
                    <span className="text-brand-100">{companions.length}</span>{" "}
                    {typeLabel}
                  </>
                )}
              </h2>
              {appliedFilters.city && (
                <p className="text-xs text-gray-400 mt-0.5">
                  in {appliedFilters.city}
                </p>
              )}
            </div>
          </div>

          {/* ── Loading State ── */}
          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* ── Error State ── */}
          {isError && !isLoading && (
            <div className="flex items-center justify-center p-4">
              <div className=" p-8 md:p-12 text-center max-w-lg w-full animate-fadeIn">
                {/* Icon Container */}
                <div className="mx-auto w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
                  <AlertTriangle className="w-8 h-8 text-red-400" />
                </div>

                {/* Title & Message */}
                <h3 className="text-2xl font-black text-[#003366] mb-3">
                  Oops! Something went wrong
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {
                    "We couldn't load the profile details. This might be a connection issue or an invalid link."
                  }
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={() => window.history.back()}
                    variant="primary"
                    className="rounded-full"
                  >
                    Go Back
                  </Button>
                  <Button
                    onClick={() => window.location.reload()}
                    variant="secondary"
                    className="rounded-full"
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* ── Empty State ── */}
          {!isLoading && !isError && companions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">No results found</h3>
              <p className="text-sm text-gray-400 max-w-xs">
                Try adjusting your filters to find available companions.
              </p>
              <button
                onClick={() => handleFilterChange("reset", null)}
                className="mt-6 px-6 py-2.5 bg-brand-100 text-white rounded-xl text-sm font-bold hover:bg-brand-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* ── Cards Grid ── */}
          {!isLoading && !isError && companions.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {companions.map((companion) => (
                <CompanionCard
                  key={companion.id}
                  {...companion}
                  isCompanion={companion.isCompanion}
                />
              ))}
            </div>
          )}

          {/* ── Pagination ── */}
          {!isLoading && companions.length > 0 && (
            <div className="flex flex-col items-center gap-4">
              <div className="mt-14 flex justify-center items-center gap-2">
                <Button
                  onClick={() =>
                    setAppliedFilters((p) => ({
                      ...p,
                      page: Math.max(1, p.page - 1),
                    }))
                  }
                  variant={"outline"}
                  size={"sm"}
                  disabled={appliedFilters.page === 1}
                  className="w-10 h-10 rounded-full  disabled:cursor-not-allowed cursor-pointer transition-all duration-200"
                >
                  <ChevronDown className="w-5 h-5 rotate-90" />
                </Button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: data?.data.totalPages }).map((_, i) => {
                    return (
                      <Button
                        key={i}
                        onClick={() => {
                          window.scrollTo(0, 0);
                          setAppliedFilters((p) => ({ ...p, page: i + 1 }));
                        }}
                        variant={
                          appliedFilters.page === i + 1 ? "primary" : "ghost"
                        }
                        size="sm"
                        className="rounded-full w-11 h-10"
                      >
                        {i + 1}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  onClick={() => {
                    window.scrollTo(0, 0);
                    setAppliedFilters((p) => ({ ...p, page: p.page + 1 }));
                  }}
                  variant={"outline"}
                  size={"sm"}
                  disabled={appliedFilters.page === data?.data.totalPages}
                  className="w-10 h-10 rounded-full disabled:cursor-not-allowed cursor-pointer transition-all duration-200"
                >
                  <ChevronDown className="w-5 h-5 -rotate-90" />
                </Button>
              </div>
              <p className="text-sm text-gray-400">
                Page {appliedFilters.page} of {data?.data.totalPages}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CompanionsPage;
