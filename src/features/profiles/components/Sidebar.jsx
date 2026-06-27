import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Toast } from "primereact/toast";
import { useRef, useState } from "react";
import {
  Star,
  Compass,
  Mountain,
  Utensils,
  ScrollText,
  Calendar,
  Clock,
  Users,
  DollarSign,
  MapPin,
  Pencil,
  Trash2,
  CreditCard,
  Save,
  X,
} from "lucide-react";
import Button from "../../../shared/components/ui/Button";
import { useLastBooking, useUpdateBooking } from "../hooks/useProfile";
import { useAuthStore } from "../../../shared/store/authStore";

// 1. Schema Definition using Zod
const bookingSchema = z.object({
  destination: z.string().min(3, "Destination must be at least 3 characters"),
  members: z.coerce
    .number()
    .min(1, "At least 1 member")
    .max(20, "Max 20 members"),
  duration: z.coerce
    .number()
    .min(1, "Min 1 hour")
    .max(8, "Max 8 hours per day"),
  date: z.string().min(1, "Date is required"),
});

export default function Sidebar({ profileData }) {
  const toast = useRef(null);
  const { user } = useAuthStore();
  const touristId = profileData?.userId || user?.userId;

  // Hooks
  const { data: rawBookingData, isLoading: loadingBooking } =
    useLastBooking(touristId);
  const updateBookingMutation = useUpdateBooking();

  // React Hook Form Setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      destination: "",
      members: 1,
      duration: 1,
      date: "",
    },
  });

  const [isEditingBooking, setIsEditingBooking] = useState(false);

  console.log(profileData);
  console.log(rawBookingData);
  
  const bookingsList = rawBookingData?.data || rawBookingData || [];
  const pendingBookings = bookingsList.filter(
    (b) => b?.bookingStatus?.toLowerCase() === "pending",
  );
  const lastPendingBooking =
    pendingBookings.length > 0
      ? pendingBookings[pendingBookings.length - 1]
      : null;

  
  useEffect(() => {
    if (lastPendingBooking && isEditingBooking) {
      reset({
        destination: lastPendingBooking.destination || "",
        members: lastPendingBooking.members || 1,
        duration: lastPendingBooking.duration || 1,
        date: lastPendingBooking.bookingDate?.split("T")[0] || "",
      });
    }
  }, [lastPendingBooking, isEditingBooking, reset]);

  
  const onSubmit = (data) => {
    if (!lastPendingBooking) return;

    const bookingId = lastPendingBooking.bookingId || lastPendingBooking.id;
    const hourlyRate = profileData?.hourlyRate || 25;
    const newTotalPrice =
      parseInt(data.duration) * hourlyRate * parseInt(data.members);

    updateBookingMutation.mutate(
      {
        url: `api/Booking/EditBooking/${bookingId}`,
        method: "PUT",
        data: {
          bookingId: bookingId,
          providerId: lastPendingBooking.providerId,
          touristId: lastPendingBooking.touristId,
          bookingTypeId: lastPendingBooking.bookingTypeId || 1,
          members: parseInt(data.members),
          destination: data.destination,
          duration: parseInt(data.duration),
          totalPrice: newTotalPrice,
          bookingDate: data.date,
          bookingStatus: "Pending",
        },
      },
      {
        onSuccess: () => {
          toast.current.show({
            severity: "success",
            summary: "Success",
            detail: "Booking updated successfully!",
            life: 3000,
          });
          setIsEditingBooking(false);
        },
        onError: () => {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Failed to update booking.",
            life: 3000,
          });
        },
      },
    );
  };

  const handleCancelBooking = () => {
    if (!lastPendingBooking) return;

    
    const bookingId = lastPendingBooking.bookingId || lastPendingBooking.id;
    if (!bookingId) {
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Invalid Booking ID",
        life: 3000,
      });
      return;
    }

   
    updateBookingMutation.mutate(
      {
        url: `api/Booking/CancelleBookingStatus/${bookingId}`, 
        method: "POST", 
        data: {},
      },
      {
        onSuccess: () => {
          toast.current.show({
            severity: "warn",
            summary: "Cancelled",
            detail: "Booking has been cancelled successfully.",
            life: 3000,
          });
          
        },
        onError: (err) => {
          console.error(err);
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Failed to cancel booking. Please try again.",
            life: 3000,
          });
        },
      },
    );
  };

  const handlePayment = () => {
    toast.current.show({
      severity: "info",
      summary: "Payment",
      detail: "Redirecting to payment gateway...",
      life: 3000,
    });
  };

  // Helper Components (InputField with Error Handling)
  const InputField = ({ label, name, type = "text", placeholder }) => (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] ml-3 font-bold text-[#94A3B8] uppercase">
        {label}
      </label>
      <input
        type={type}
        {...register(name)}
        placeholder={placeholder}
        className={`w-full bg-[#F8FAFC] border rounded-full px-4 py-3 text-sm text-[#003366] focus:outline-none focus:ring-1 transition-all ${
          errors[name]
            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
            : "border-[#E2E8F0] focus:border-[#003366] focus:ring-[#003366]"
        }`}
      />
      {errors[name] && (
        <span className="text-[10px] text-red-500 ml-3 font-bold">
          {errors[name].message}
        </span>
      )}
    </div>
  );

  // Skeleton Loader
  const BookingSkeleton = () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-6 w-32 bg-gray-200 rounded-lg mb-4"></div>
      <div className="bg-[#F8FAFC] p-4 rounded-2xl space-y-4 border border-gray-100">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-4 w-full bg-gray-200 rounded"></div>
        ))}
      </div>
      <div className="h-12 w-full bg-gray-200 rounded-full"></div>
    </div>
  );

  return (
    <>
      <Toast ref={toast} />
      <div className="flex flex-col gap-5 relative">
        {/* PrimeReact Toast Container */}

        {/* Pending Booking Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-50">
            <h3 className="text-lg font-bold text-[#003366] flex items-center gap-2">
              <Clock size={20} className="text-gray-500" /> Pending Booking
            </h3>
          </div>

          {loadingBooking ? (
            <BookingSkeleton />
          ) : lastPendingBooking ? (
            !isEditingBooking ? (
              /* View Mode */
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="bg-[#F8FAFC] p-4 rounded-2xl space-y-3 border border-gray-100">
                  <InfoRow
                    icon={MapPin}
                    label="Destination"
                    value={lastPendingBooking.destination}
                  />
                  <InfoRow
                    icon={Calendar}
                    label="Date"
                    value={lastPendingBooking.bookingDate?.split("T")[0]}
                  />
                  <InfoRow
                    icon={Clock}
                    label="Duration"
                    value={`${lastPendingBooking.duration} Hours`}
                  />
                  <InfoRow
                    icon={Users}
                    label="Members"
                    value={lastPendingBooking.members}
                  />
                  <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                    <span className="text-xs text-[#94A3B8] font-bold uppercase flex items-center gap-1">
                      <DollarSign size={12} /> Total
                    </span>
                    <span className="text-lg font-bold text-[#003366]">
                      ${lastPendingBooking.totalPrice}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mt-auto">
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={handlePayment}
                    icon={CreditCard}
                    className="rounded-full"
                  >
                    Proceed to Payment
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setIsEditingBooking(true)}
                      icon={Pencil}
                      className="rounded-full"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="warning"
                      size="sm"
                      onClick={handleCancelBooking}
                      icon={Trash2}
                      className="rounded-full"
                      isLoading={updateBookingMutation.isPending}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              /* Edit Mode Form */
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <InputField
                    label="Destination"
                    name="destination"
                    placeholder="e.g. Pyramids"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="Members" name="members" type="number" />
                    <InputField
                      label="Duration (Max 8)"
                      name="duration"
                      type="number"
                    />
                  </div>
                  <InputField label="Date" name="date" type="date" />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 mt-auto">
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    icon={Save}
                    className="rounded-full"
                    isLoading={updateBookingMutation.isPending}
                  >
                    Save
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    icon={X}
                    onClick={() => setIsEditingBooking(false)}
                    className="rounded-full"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 text-[#94A3B8]">
              <Calendar size={24} className="mb-3 text-gray-300" />
              <p className="text-sm font-medium">No pending bookings.</p>
            </div>
          )}
        </div>

        {/* Interests Card (Static) */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-[#003366]/5 rounded-lg text-[#003366]">
              <Star size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#003366]">Interests</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InterestItem icon={Compass} label="History & Archeology" />
            <InterestItem icon={Mountain} label="Desert Trekking" />
            <InterestItem icon={Utensils} label="Culinary Arts" />
            <InterestItem icon={ScrollText} label="Ancient Hieroglyphs" />
          </div>
        </div>
      </div>
    </>
  );
}

// Helper Components
function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-[#94A3B8] font-bold uppercase flex items-center gap-1">
        <Icon size={12} /> {label}
      </span>
      <span className="text-sm font-bold text-[#003366]">{value}</span>
    </div>
  );
}

function InterestItem({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-gray-100 transition-all group cursor-default">
      <div className="p-1.5 bg-white rounded-lg text-[#003366] shadow-sm">
        <Icon size={16} />
      </div>
      <span className="text-xs font-bold text-[#003366]">{label}</span>
    </div>
  );
}
