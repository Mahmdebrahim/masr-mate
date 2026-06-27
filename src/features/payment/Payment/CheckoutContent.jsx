import React, { useState } from "react";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { CreditCard, ShieldCheck, CalendarCheck } from "lucide-react";
import CustomButton from "../../../shared/components/ui/Button.jsx";
import PaymentCompanionCard from "../../../features/companionDashboard/Components/PaymentCompanionCard.jsx";
import { useNavigate } from "react-router-dom";

export default function CheckoutForm({ methods, bookingId }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handlePayment = async (formData) => {
    if (!stripe || !elements) return;

    setLoading(true);
    setErrorMessage(null);

    const return_url = `${window.location.origin}/CofirmedPayment`;

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url,
        receipt_email: formData.email,
        shipping: {
          name: formData.fullName,
          address: { country: formData.country },
        },
      },
      redirect: "if_required",
    });

    setLoading(false);

    if (error) {
      setErrorMessage(error.message);
    } else if (paymentIntent?.status === "succeeded") {
      navigate(`/CofirmedPayment?bookingId=${bookingId}`);
    }
  };

  return (
    <div className="p-8 min-h-screen mx-auto">
      <h1 className="text-4xl font-bold text-[#003366] my-4">
        Secure Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mx-auto">
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow p-6">
            <h2 className="text-xl font-bold text-[#003366] mb-6 flex items-center gap-2">
              <CreditCard /> Payment Method
            </h2>

            <div className="mb-4">
              <PaymentElement />
            </div>

            {errorMessage && (
              <div className="text-red-500 mb-4 text-sm font-medium">
                {errorMessage}
              </div>
            )}

            <CustomButton
              onClick={methods.handleSubmit(handlePayment)}
              variant="primary"
              isLoading={loading}
              icon={ShieldCheck}
              className="w-full mt-4 rounded-full"
              fullWidth={true}
            >
              {loading ? "Processing..." : "Confirm Booking"}
            </CustomButton>
          </div>
        </div>

        <div className="col-span-1">
          <div className="sticky top-5">
            <PaymentCompanionCard />
            <div className="mt-4 w-fit mx-auto bg-[#D1FAE5] p-4 rounded-xl border border-green-200 shadow-sm">
              <div className="flex gap-2 mb-2">
                <CalendarCheck className="text-green-700" size={24} />
                <h2 className="text-[#065F46] font-bold">
                  24 hour Cancellation policy
                </h2>
              </div>
              <p className="text-sm text-green-800 ml-8">
                Cancel before 24 hours of the trip for a full refund
              </p>
            </div>
            <div className="w-fit mx-auto text-gray-400 mt-6 text-center space-y-2">
              <div className="flex justify-center items-center gap-2 text-sm font-semibold">
                <ShieldCheck size={18} />
                <p>SSL Secure 256-Bit Encryption</p>
              </div>
              <p className="text-xs">
                By Clicking 'Confirm Booking' you Agree to Masr Mate's Terms and
                Privacy Policy
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
