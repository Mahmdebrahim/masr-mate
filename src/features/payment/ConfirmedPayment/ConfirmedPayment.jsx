import React, { useEffect, useState } from "react";
import {
  Check,
  Compass,
  MessageSquare,
  ShieldCheck,
  Calendar,
  MapPin,
  DollarSign,
} from "lucide-react";
import Button from "../../../shared/components/ui/Button";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { api } from "../../../shared/services/api.js";
import { Triangle } from "react-loader-spinner";

export default function ConfirmedPayment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const bookingId = searchParams.get("bookingId");

  console.log(booking);

  useEffect(() => {
    if (!bookingId) {
      setLoading(false);
      return;
    }

    api
      .get(`/api/Booking/GetBooking/${bookingId}`)
      .then((res) => {
        const data = res.data?.data || res.data;
        setBooking(data);
      })
      .catch((err) => {
        console.error("Failed to fetch booking details", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [bookingId]);

  if (loading) {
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

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6 shadow-sm">
            <Check className="w-10 h-10 text-green-600" strokeWidth={3} />
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-[#003366] mb-3">
            Booking Confirmed!
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            Thank you for your payment. Your journey is officially on the
            calendar. We have sent a confirmation email to your inbox.
          </p>
        </div>

        {/* Booking Details Card */}
        {booking && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 mb-8 transition-all hover:shadow-md">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-[#003366]">
                Booking Summary
              </h3>
              <span className="px-3 py-1 rounded-full bg-blue-50 text-[#003366] text-xs font-bold uppercase tracking-wide">
                #{booking.bookingId}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DetailItem
                icon={<MapPin size={18} className="text-gray-400" />}
                label="Destination"
                value={booking.destination}
              />
              <DetailItem
                icon={<Calendar size={18} className="text-gray-400" />}
                label="Date"
                value={booking.bookingDate?.split("T")[0]}
              />
              <DetailItem
                icon={<Compass size={18} className="text-gray-400" />}
                label="Duration"
                value={`${booking.duration} Hours`}
              />
              <DetailItem
                icon={<DollarSign size={18} className="text-gray-400" />}
                label="Total Paid"
                value={`$${booking.totalPrice}`}
                isPrice={true}
              />
            </div>
          </div>
        )}

        {/* Next Steps Section */}
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <Compass className="text-[#C5A059]" size={20} />
            <h2 className="text-lg font-bold text-[#003366]">What's Next?</h2>
          </div>

          <div className="space-y-6">
            <StepItem
              num="1"
              title="Message your Companion"
              desc="Coordinate meeting points and finalize specific interests for your trip."
            />
            <StepItem
              num="2"
              title="Check your Dashboard"
              desc="View real-time updates, itinerary changes, and digital tickets."
            />
            <StepItem
              num="3"
              title="Get Ready for Adventure"
              desc="Pack comfortable walking shoes and get ready for an authentic experience!"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-gray-200">
            <Button
              variant="primary"
              fullWidth
              className="rounded-full bg-[#003366] hover:bg-[#002244]"
              icon={Compass}
              onClick={() => navigate("/profile")} // أو الصفحة المناسبة للتفاصيل
            >
              View Trip Details
            </Button>
            <Button
              variant="secondary"
              fullWidth
              className="rounded-full border-gray-300 text-gray-700 hover:bg-gray-100"
              icon={MessageSquare}
            >
              <Link
                to={`https://wa.me/+2${booking.providerPhone}?text=Hello%2C%20I%20have%20a%20booking%20with%20you%20for%20${encodeURIComponent(booking.destination)}%0ABooking%20ID%3A%20${booking.bookingId}%0ADate%3A%20${booking.bookingDate}%0ADuration%3A%20${booking.duration}%20hours%0AGuests%3A%20${booking.members}%0ATotal%20Price%3A%20%24${booking.totalPrice}%0A%0APlease%20confirm%20the%20details.%20Thank%20you!`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact With Your Guide
              </Link>
            </Button>
          </div>
        </div>

        {/* Footer Security Note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-gray-400 text-sm bg-gray-50 px-4 py-2 rounded-full border border-gray-100">
            <ShieldCheck size={16} className="text-green-600" />
            <span>Secure Payment Processed by Stripe</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Components for cleaner code
function DetailItem({ icon, label, value, isPrice }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1">{icon}</div>
      <div>
        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">
          {label}
        </p>
        <p
          className={`font-semibold ${isPrice ? "text-green-600 text-lg" : "text-[#003366]"}`}
        >
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

function StepItem({ num, title, desc }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-8 h-8 rounded-full bg-[#003366] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm">
        {num}
      </div>
      <div>
        <h3 className="font-bold text-[#003366] text-sm mb-1">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
