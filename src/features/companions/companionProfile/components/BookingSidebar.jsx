import React, { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";
import { useQuery } from "@tanstack/react-query"; // استيراد مهم
import {
  ShieldCheck,
  Banknote,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Pencil,
  X,
} from "lucide-react";
import Button from "../../../../shared/components/ui/Button";
import { useAuthStore } from "../../../../shared/store/authStore";
import { useCreateBooking } from "../hooks/useCompanion";
import axiosInstance from "../../../../shared/services/api";
import { useNavigate } from "react-router-dom";


const bookingSchema = z
  .object({
    members: z.coerce.number().min(1, "At least 1 member is required"),
    duration: z.coerce.number().min(1, "Min 1 hour").max(8, "Max 8 hours"),
    date: z.string().min(1, "Date is required"),
    destination: z.string().min(1, "Please select a destination"),
    customDestination: z.string().optional(),
  })
  .refine((data, ctx) => {
    if (
      data.destination === "custom" &&
      (!data.customDestination || data.customDestination.trim() === "")
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please enter your customized destination",
        path: ["customDestination"],
      });
    }
    return true;
  });

export default function BookingSidebar({ companionData }) {
  const toast = useRef(null);
  const { user } = useAuthStore();
  const createBookingMutation = useCreateBooking();

  const navigate = useNavigate();
  console.log(companionData)

  const [createdBookingId, setCreatedBookingId] = useState(null);
  const firstName = companionData?.data.fullName?.split(" ")[0] || "Companion";
  const hourlyRate = companionData?.data.hourlyRate || 25;

  // خيارات الـ Dropdown
  const destinationOptions = [
    { label: `Let ${firstName} Choose`, value: `Let ${firstName} Choose` },
    { label: "Giza Pyramids", value: "Giza Pyramids" },
    { label: "Old Cairo", value: "Old Cairo" },
    { label: "National Museum", value: "National Museum" },
    { label: "Other (Type destination...)", value: "custom" },
  ];

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      members: 1,
      duration: 1,
      date: new Date().toISOString().split("T")[0],
      destination: `Let ${firstName} Choose`,
      customDestination: "",
    },
  });

  const watchedDestination = watch("destination");
  const watchedDuration = watch("duration");
  const watchedMembers = watch("members");
  const estimatedTotal = hourlyRate * watchedDuration * watchedMembers;

  const { data: confirmedBooking, isLoading: isFetchingDetails } = useQuery({
    queryKey: ["booking", createdBookingId],
    queryFn: async () => {
      if (!createdBookingId) return null;
      const { data } = await axiosInstance.get(
        `api/Booking/GetBooking/${createdBookingId}`,
      );
      return data.data || data; 
    },
    enabled: !!createdBookingId, 
  });

  const getProviderId = () => {
    const rawId =
      companionData?.data.userId ??
      companionData?.data.id ??
      companionData?.providerId ??
      companionData?.ProviderId;
    const cleanId = parseInt(rawId, 10);
    return isNaN(cleanId) ? null : cleanId;
  };

  const onSubmit = (data) => {
    const providerId = getProviderId();
    if (!providerId) {
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Invalid Companion ID",
        life: 3000,
      });
      return;
    }

    const finalDestination =
      data.destination === "custom" ? data.customDestination : data.destination;

    createBookingMutation.mutate(
      {
        url: "api/Booking/CreateBooking",
        method: "POST",
        data: {
          providerId: providerId,
          touristId: user?.userId || 1,
          bookingTypeId: 1,
          members: Number(data.members),
          duration: Number(data.duration),
          totalPrice: Number(estimatedTotal),
          destination: finalDestination,
          bookingStatus: "Pending",
          bookingDate: data.date,
        },
      },
      {
        onSuccess: (response) => {
         
          const bookingId =
            response.bookingId || response.id || response.data?.bookingId;

          if (bookingId) {
            setCreatedBookingId(bookingId); 
            toast.current.show({
              severity: "success",
              summary: "Success",
              detail: "Booking created!",
              life: 3000,
            });
          } else {
            toast.current.show({
              severity: "warn",
              summary: "Warning",
              detail: "Booking created but ID not found.",
              life: 3000,
            });
          }
        },
        onError: () => {
          toast.current.show({
            severity: "error",
            summary: "Error",
            detail: "Failed to book.",
            life: 3000,
          });
        },
      },
    );
  };

  const handleCancel = () => {
    setCreatedBookingId(null);
    reset();
  };

  const handleEdit = () => {
    setCreatedBookingId(null);
  };

  const handlePayment = () => {
    navigate(`/payment/checkout/${createdBookingId}`);
    toast.current.show({
      severity: "info",
      summary: "Payment",
      detail: "Redirecting...",
      life: 3000,
    });
  };

  // ==========================================
  // Success State (Using fetched data)
  // ==========================================
  if (createdBookingId && confirmedBooking) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex flex-col gap-6 animate-fadeIn sticky top-4">
        <Toast ref={toast} position="top-right" style={{ zIndex: 99999 }} />
        <div className="flex flex-col items-center text-center gap-2 border-b border-slate-50 pb-4">
          <CheckCircle2 className="w-12 h-12 text-[#2D9E64]" />
          <h3 className="text-[20px] font-black text-[#003366]">
            Booking Confirmed!
          </h3>
        </div>

        <div className="bg-[#F8FAFC] rounded-2xl p-4 flex flex-col gap-3.5 border border-slate-100 text-[14px]">
          <InfoRow label="Destination" value={confirmedBooking.destination} />
          <InfoRow
            label="Date"
            value={confirmedBooking.bookingDate?.split("T")[0]}
          />
          <InfoRow
            label="Duration"
            value={`${confirmedBooking.duration} Hours`}
          />
          <InfoRow
            label="Members"
            value={`${confirmedBooking.members} Persons`}
          />
          <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
            <span className="text-[#003366] font-extrabold">Total Price</span>
            <span className="text-[#2D9E64] font-black">
              ${Number(confirmedBooking.totalPrice).toFixed(2)}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3.5 pt-2">
          <Button
            onClick={handlePayment}
            icon={CreditCard}
            fullWidth
            className="rounded-full"
          >
            Proceed to Payment
          </Button>
          <div className="flex w-full items-center gap-3">
            <Button
              onClick={handleEdit}
              variant="outline"
              icon={Pencil}
              fullWidth
              className="rounded-full"
            >
              Edit
            </Button>
            <Button
              onClick={handleCancel}
              icon={X}
              variant="warning"
              fullWidth
              className="rounded-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // Form State
  // ==========================================
  return (
    <>
      <Toast ref={toast} position="top-right" style={{ zIndex: 99999 }} />
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col gap-6 transition-all sticky top-4">
        {/* Pricing Header */}
        <div className="flex items-center justify-between">
          {/* ... نفس كود الهيدر ... */}
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              PRICING OPTIONS
            </span>
            <div className="flex items-center gap-3 mt-1.5">
              <div className="flex items-baseline gap-0.5">
                <span className="text-[24px] font-black text-[#003366]">
                  ${hourlyRate}
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  /hr
                </span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* Members */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] ml-3 font-bold text-[#94A3B8] uppercase block mb-1">
              Members
            </label>
            <input
              type="number"
              min="1"
              {...register("members")}
              className={`w-full bg-[#F8FAFC] border border-[#003366] rounded-full px-5 py-3 text-sm font-semibold text-[#003366] focus:outline-none ${errors.members ? "border-red-500" : ""}`}
            />
            {errors.members && (
              <span className="text-[10px] text-red-500 ml-3 font-bold">
                {errors.members.message}
              </span>
            )}
          </div>

          {/* Destination */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] ml-3 font-bold text-[#94A3B8] uppercase block mb-1">
              Destination
            </label>
            <Controller
              name="destination"
              control={control}
              render={({ field }) => (
                <Dropdown
                  value={field.value}
                  options={destinationOptions}
                  onChange={(e) => field.onChange(e.value)}
                  placeholder="Select"
                  className={`custom-prime-dropdown w-full ${errors.destination ? "p-invalid" : ""}`}
                />
              )}
            />
            {errors.destination && (
              <span className="text-[10px] text-red-500 ml-3 font-bold">
                {errors.destination.message}
              </span>
            )}
          </div>

          {watchedDestination === "custom" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] ml-3 font-bold text-[#94A3B8] uppercase block mb-1">
                Enter Destination
              </label>
              <input
                type="text"
                {...register("customDestination")}
                className="w-full bg-[#F8FAFC] border border-[#003366] rounded-full px-5 py-3 text-sm"
                placeholder="Type here..."
              />
            </div>
          )}

          {/* Duration & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] ml-3 font-bold text-[#94A3B8] uppercase block mb-1">
                Duration (max 8)
              </label>
              <input
                type="number"
                min="1"
                max="8"
                {...register("duration")}
                className={`w-full bg-[#F8FAFC] border border-[#003366] rounded-full px-5 py-3 text-sm ${errors.duration ? "border-red-500" : ""}`}
              />
              {errors.duration && (
                <span className="text-[10px] text-red-500 ml-3 font-bold">
                  {errors.duration.message}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] ml-3 font-bold text-[#94A3B8] uppercase block mb-1">
                Date
              </label>
              <input
                type="date"
                {...register("date")}
                className={`w-full bg-[#F8FAFC] border border-[#003366] rounded-full px-5 py-3 text-sm ${errors.date ? "border-red-500" : ""}`}
              />
              {errors.date && (
                <span className="text-[10px] text-red-500 ml-3 font-bold">
                  {errors.date.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="text-lg font-bold text-[#003366]">
              Estimated Total
            </span>
            <span className="text-2xl font-black text-[#003366]">
              ${estimatedTotal.toFixed(2)}
            </span>
          </div>

          <Button
            type="submit"
            isLoading={createBookingMutation.isPending}
            fullWidth
            className="rounded-full shadow-lg shadow-[#003366]/10 mt-2"
          >
            Book Now
          </Button>
        </form>
      </div>
    </>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-400 font-medium">{label}</span>
      <span className="text-[#003366] font-bold">{value}</span>
    </div>
  );
}
