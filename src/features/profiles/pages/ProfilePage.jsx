import { useState } from "react";
import { Navigate } from "react-router-dom";
import ProfileHeader from "../components/ProfileHeader";
import AboutCard from "../components/AboutCard";
import Sidebar from "../components/Sidebar";
import LastBookingCard from "../components/LastBookingCard";
import { useProfile, useLastBooking } from "../hooks/useProfile";
import EditProfileModal from "../components/EditProfileModal";
import { useAuthStore } from "../../../shared/store/authStore";
import { Triangle } from "react-loader-spinner";
import { AlertTriangle } from "lucide-react";

export default function ProfilePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user, _hasHydrated } = useAuthStore();

  if (!user?.userId) {
    return <Navigate to="/auth/login" replace />;
  }

  const { data: profileData, isLoading, isError, error } = useProfile(user);
  

  const touristId = profileData?.userId || user?.userId;

  console.log(profileData);

  const { data: rawBookingData, isPending } = useLastBooking(touristId);

  if (isLoading || !_hasHydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <Triangle
          height={80}
          width={80}
          radius={9}
          color="#003366"
          ariaLabel="Triangle-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    );
  }

  // 2. Error State
  if (isError) {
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

  // Get last completed booking
  const bookingsList = rawBookingData?.data || rawBookingData;
  let singleLastBooking = null;

  if (Array.isArray(bookingsList) && bookingsList.length > 0) {
    const completedBookings = bookingsList.filter(
      (b) => b?.bookingStatus?.toLowerCase() === "completed",
    );
    if (completedBookings.length > 0) {
      singleLastBooking = completedBookings[completedBookings.length - 1];
    }
  }

  // 3. Main View
  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <ProfileHeader
          profileData={profileData}
          onEditClick={() => setIsModalOpen(true)}
        />

        {/* Main Content Layout */}
        <div className="flex flex-col gap-8 lg:flex-row items-start">
          {/* Left Column: About & Last Booking */}
          <div className="flex-1 w-full space-y-8">
            <AboutCard profileData={profileData} />
            <LastBookingCard
              bookingData={singleLastBooking}
              isLoading={isPending}
            />
          </div>

          {/* Right Column: Sidebar (Sticky) */}
          <div className="w-full lg:w-96 shrink">
            <div className="sticky top-24 space-y-6 h-full">
              <Sidebar profileData={profileData} />
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        visible={isModalOpen}
        onHide={() => setIsModalOpen(false)}
        profileData={profileData}
      />
    </div>
  );
}
