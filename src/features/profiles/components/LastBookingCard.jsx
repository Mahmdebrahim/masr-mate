import { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  DollarSign,
  MapPin,
  MessageSquarePlus,
  FolderOpen,
  X,
  Send,
} from "lucide-react";
import { useAddReview } from "../hooks/useProfile";
import Button from "../../../shared/components/ui/Button";
import { Rating } from "primereact/rating";

export default function LastBookingCard({ bookingData }) {
  const [showReviewForm, setShowReviewForm] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  console.log(bookingData)

  const addReviewMutation = useAddReview();

  const formattedDate =
    bookingData?.bookingDate?.split("T")[0] ||
    bookingData?.bookingDate ||
    "N/A";
  const displayPrice =
    typeof bookingData?.totalPrice === "number"
      ? bookingData.totalPrice.toFixed(2)
      : parseFloat(bookingData?.totalPrice || 0).toFixed(2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!comment.trim()) {
      setErrorMsg("Please write your review comment.");
      return;
    }
    if (rating === 0) {
      setErrorMsg("Please select a rating.");
      return;
    }

    try {
      await addReviewMutation.mutateAsync({
        method: "post",
        url: "/api/Review/AddReview",
        data: {
          bookingId: bookingData?.bookingId ?? bookingData?.BookingId ?? 1,
          providerId: bookingData?.providerId ?? bookingData?.ProviderId ?? 11,
          rating: rating,
          comment: comment,
        },
      });
      

      setSuccessMsg(
        "Review submitted successfully! Thank you for your feedback.",
      );
      // setComment("");
      // setRating(0);

      setTimeout(() => {
        setShowReviewForm(false);
        setSuccessMsg("");
      }, 3000);
    } catch (err) {
      console.error("Add review failed:", err);
      const serverError =
        err?.message || err?.title || (typeof err === "string" ? err : null);
      setErrorMsg(serverError || "Failed to submit review. Please try again.");
    }
  };

  const isSubmitting = addReviewMutation.isPending;

  return (
    <div className="mt-8 space-y-6">
      {/* 🔹 Section Title */}
      <div className="flex items-center gap-3 mb-6 px-1">
        <div className="w-1 h-6 rounded-full bg-[#FBB03B]" />
        <h2 className="text-3xl font-bold text-[#003366] leading-8">
          Last Booking
        </h2>
      </div>

      <div className="flex flex-col xl:flex-row gap-6 items-start w-full">
        {!bookingData ? (
          <div className="flex-1 w-full rounded-4xl border border-dashed border-slate-200 bg-white p-12 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center text-center min-h-[380px]">
            <div className="h-16 w-16 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
              <FolderOpen className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-[#003366]">
              No Completed Bookings
            </h3>
            <p className="text-sm text-slate-400 max-w-sm mt-1">
              You don't have any completed tours yet. Only finalized trips will
              display here for review.
            </p>
          </div>
        ) : (
          /*  Premium Card Box */
          <div className="flex-1 w-full relative rounded-4xl border border-slate-100 bg-white p-8 shadow-sm overflow-hidden transition-all duration-300  flex flex-col justify-between min-h-[380px]">
            {/* Background Decorations */}
            <div className="absolute right-0 top-0 w-48 h-48 bg-linear-to-bl from-[#003366]/5 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute left-1/3 -bottom-12 w-64 h-64 bg-[#003366]/1 rounded-full pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-6">
              {/* Destination Hero Area */}
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#003366]/5 border border-[#003366]/10 shadow-inner transition-transform duration-300 shrink-0">
                  <MapPin className="h-10 w-10 text-[#003366]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
                    Destination
                  </span>
                  <h3 className="text-3xl font-bold text-[#003366] tracking-tight mt-0.5">
                    {bookingData?.destination || "N/A"}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-emerald-600 capitalize tracking-wide">
                      {bookingData?.bookingStatus || "Completed"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking Details Grid */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 border-t border-slate-100 pt-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#003366]" /> Date
                  </span>
                  <span className="text-sm font-bold text-[#003366]">
                    {formattedDate}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#003366]" /> Duration
                  </span>
                  <span className="text-sm font-bold text-[#003366]">
                    {bookingData?.duration || 0} Days
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#003366]" /> Members
                  </span>
                  <span className="text-sm font-bold text-[#003366]">
                    {bookingData?.members || 1}{" "}
                    {bookingData?.members === 1 ? "Person" : "People"}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-[#003366]" /> Total
                    Price
                  </span>
                  <span className="text-sm font-bold text-[#003366] bg-[#003366]/10 px-2.5 py-0.5 rounded-lg w-fit">
                    {displayPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Add Review Trigger Button */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end relative z-10">
              <Button
                onClick={() => setShowReviewForm(!showReviewForm)}
                variant={ "secondary"}
                icon={showReviewForm ? X : MessageSquarePlus}
                className="rounded-full"
              >
                {showReviewForm ? (
                  <>
                    <span>Close Form</span>
                  </>
                ) : (
                  <>
                    <span>Add Review</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Review Form Box (Using PrimeReact Rating with Custom Color) */}
        {showReviewForm && bookingData && (
          <div className="flex-1 w-full relative rounded-4xl border border-gray-100 bg-linear-to-br from-white to-[#003366]/5 p-8 shadow-sm transition-all duration-500 transform animate-fadeIn min-h-[380px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#C5A059]/20">
                <div>
                  <h3 className="text-lg font-bold text-[#003366] leading-tight">
                    Write a Review
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    For your {bookingData?.destination || "Current"} Tour
                  </p>
                </div>
                <button
                  onClick={() => setShowReviewForm(false)}
                  className="p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* PrimeReact Rating Component with Custom Gold Color */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Overall Rating <span className="text-rose-500">*</span>
                  </label>
                  <div className="custom-gold-rating">
                    <Rating
                      value={rating}
                      onChange={(e) => setRating(e.value)}
                      cancel={false}
                      stars={5}
                      className="text-2xl"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Your Review <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share the highlights of your expedition..."
                    rows={3}
                    disabled={isSubmitting}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#003366] focus:border-[#003366] focus:outline-none focus:ring-1 focus:ring-[#003366] transition-all"
                  />
                </div>

                {errorMsg && (
                  <div className="text-xs text-red-500 bg-red-50 p-3 rounded-xl border border-rose-100">
                    {errorMsg}
                  </div>
                )}
                {successMsg && (
                  <div className="text-xs text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                    {successMsg}
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                    icon={Send}
                    variant="primary"
                    className="rounded-full mt-5"
                  >
                    Submit Review
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
