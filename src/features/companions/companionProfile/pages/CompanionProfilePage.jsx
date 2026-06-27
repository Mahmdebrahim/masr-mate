import { useParams } from "react-router-dom";
import { useCompanionDetails } from "../hooks/useCompanion";
import CompanionHero from "../components/CompanionHero";
import CompanionAbout from "../components/CompanionAbout";
import FavoriteExperiences from "../components/FavoriteExperiences";
import BookingSidebar from "../components/BookingSidebar";
import LatestReviews from "../components/LatestReviews";
import { AlertTriangle } from "lucide-react";
import { Triangle } from "react-loader-spinner";
import Button from "../../../../shared/components/ui/Button";

export default function CompanionProfilePage() {
  const { id } = useParams();
  const {
    data: companionData,
    isLoading,
    isError,
    error,
  } = useCompanionDetails(id);

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <Triangle
          height={80}
          width={80}
          radius={9}
          color="#003366"
          ariaLabel="audio-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    );
  }
 console.log(companionData);
  // 2. Error State
  if (isError || !companionData) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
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
    );
  }

  // 3. Main View
  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Full width Hero */}
        <CompanionHero companionData={companionData} />

        {/* Content Layout */}
        <div className="flex flex-col gap-8 lg:flex-row items-start">
          {/* Left Column - Main Details */}
          <div className="flex-1 w-full space-y-8">
            <CompanionAbout companionData={companionData} />
            <FavoriteExperiences />
            <LatestReviews providerId={id} />
          </div>

          {/* Right Column - Booking Sidebar */}
          <div className="w-full sticky top-5  lg:w-96 shrink">
            <div className=" space-y-6 h-full">
              <BookingSidebar companionData={companionData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
