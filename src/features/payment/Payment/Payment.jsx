import React, { useState, useEffect, useRef } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "./stripe.js";
import { api } from "../../../shared/services/api.js";
import { useParams, useNavigate } from "react-router-dom";
import { AlertTriangle, Lock } from "lucide-react";
import { Triangle } from "react-loader-spinner";
import CustomButton from "../../../shared/components/ui/Button.jsx";
import CheckoutContent from "./CheckoutContent";
import { useAuthStore } from "../../../shared/store/authStore.js";
import { useForm } from "react-hook-form";

export default function PaymentPage() {
  const [clientSecret, setClientSecret] = useState(null);
  const [loadingSecret, setLoadingSecret] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const currentUserId = user?.userId;

  const methods = useForm({
    defaultValues: {
      fullName: user?.fullName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      country: "eg",
    },
  });

  const hasFetched = React.useRef(false);

  useEffect(() => {
    if (!bookingId) {
      setFetchError("Booking ID is missing");
      setLoadingSecret(false);
      return;
    }

    if (!currentUserId) {
      setFetchError("Please login to proceed with payment");
      setLoadingSecret(false);
      return;
    }

    if (hasFetched.current) return;
    hasFetched.current = true;

    api.get(`/api/Booking/GetBooking/${bookingId}`)
      .then((res) => {
        const booking = res.data;

        if (booking.touristId !== currentUserId) {
          console.error("Security Alert: Unauthorized access attempt");
          throw new Error("Unauthorized: This booking does not belong to you.");
        }

        console.log("Booking Status:", booking.bookingStatus);

        if (booking.bookingStatus?.toLowerCase() !== "pending") {
          console.warn("Booking already processed. Redirecting...");
          navigate(`/CofirmedPayment?bookingId=${bookingId}&status=${booking.bookingStatus}`, { replace: true });
          return;
        }

        return api.post("/api/Payment/CreatePayment", {
          amount: booking.totalPrice * 100,
          currency: "usd",
          bookingId: Number(bookingId),
        });
      })
      .then((paymentRes) => {
        if (!paymentRes) return;

        const data = paymentRes.data;
        if (data && data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          throw new Error("Client secret not found");
        }
      })
      .catch((err) => {
        console.error("Payment Init Error:", err);
       
        setFetchError(err.message === "Navigation cancelled" ? null : (err.response?.data?.message || err.message));
      })
      .finally(() => {
        if (!clientSecret && !fetchError) {
          setTimeout(() => setLoadingSecret(false), 500);
        }
      });

  }, [bookingId, navigate, currentUserId]);

  if (loadingSecret) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <Triangle height={80} width={80} radius={9} color="#003366" ariaLabel="loading" />
      </div>
    );
  }

  if (fetchError || !clientSecret) {
    return (
      <div className="flex flex-col justify-center items-center h-screen p-4">
        <div className="bg-white p-8 text-center max-w-lg w-full">
          <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            {fetchError?.includes("Unauthorized") ? (
              <Lock className="w-8 h-8 text-red-500" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-red-500" />
            )}
          </div>
          <h3 className="text-xl font-bold text-[#003366] mb-2">
            {fetchError?.includes("Unauthorized") ? "Access Denied" : "Payment Unavailable"}
          </h3>
          <p className="text-gray-500 text-sm mb-6">
            {fetchError || "This booking cannot be paid for at the moment."}
          </p>
          <CustomButton onClick={() => navigate('/profile')} variant="primary" className="rounded-full px-8">
            Go to Profile
          </CustomButton>
        </div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ clientSecret, locale: "en" }}>
      <CheckoutContent methods={methods} bookingId={bookingId} />
    </Elements>
  );
}