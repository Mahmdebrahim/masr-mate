import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { Rating } from "primereact/rating";

export default function LatestReviews({ providerId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const numericId = Number(providerId);

    if (!providerId || isNaN(numericId)) {
      console.warn("Invalid or missing providerId:", providerId);
      setLoading(false);
      return;
    }
    const BaseUrl = import.meta.env.VITE_API_BASE_URL;
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const url = `${BaseUrl}/api/Review/GetAllReviewsForProvider/${numericId}`;

        const response = await fetch(url, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          const result = await response.json();
          console.log("API Full Response:", result);

          // التعديل الجوهري: الدخول لجوه حقل الـ data اللي جواه المصفوفة المرجوة
          if (
            result.isSuccess &&
            Array.isArray(result.data) &&
            result.data.length > 0
          ) {
            // 🔄 خلط المراجعات بشكل عشوائي (Shuffle)
            const shuffled = [...result.data];
            for (let i = shuffled.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }

            //  أخذ أول 4 مراجعات عشوائية فقط
            setReviews(shuffled.slice(0, 4));
          } else {
            console.log("No data array found inside response or it is empty");
            setReviews([]);
          }
        } else {
          console.error(`API Error. Status: ${response.status}`);
          setReviews([]);
        }
      } catch (error) {
        console.error("Network Error:", error);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [providerId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#003366] border-t-transparent" />
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
          <div className="p-2 bg-[#003366]/5 rounded-lg text-[#003366]">
            <MessageSquare size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#003366] leading-tight">
              Latest Reviews
            </h3>
            <p className="text-xs text-[#94A3B8] font-medium mt-0.5">
              What travelers say about this companion
            </p>
          </div>
        </div>
        <div className="text-center py-10 text-sm text-slate-400 font-medium border border-dashed border-slate-200 rounded-2xl bg-slate-50">
          No reviews available yet for this companion.
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 transition-all">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
        <div className="p-2 bg-[#003366]/5 rounded-lg text-[#003366]">
          <MessageSquare size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#003366] leading-tight">
            Latest Reviews
          </h3>
          <p className="text-xs text-[#94A3B8] font-medium mt-0.5">
            What travelers say about this companion
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, index) => {
          // جلب الحقول بالملي على حسب الريسبونس الراجع (تأمين الحالتين camelCase و PascalCase)
          const reviewRating = review.rating ?? review.Rating ?? 0;
          const reviewComment =
            review.comment ?? review.Comment ?? "No comment provided.";

          return (
            <div
              key={review.reviewId || index}
              className="p-6 rounded-2xl bg-[#F8FAFC] border border-gray-100 shadow-sm flex flex-col gap-3 hover:border-[#003366]/20 transition-all duration-300"
            >
              {/* النجوم بناءً على الـ rating */}
              <div className="flex items-center justify-start">
                <div className="custom-gold-rating">
                  <Rating
                    value={reviewRating}
                    readOnly
                    cancel={false}
                    stars={5}
                    className="text-[14px]"
                  />
                </div>
              </div>

              
              <p className="text-[14px] leading-[24px] text-slate-600 font-medium italic">
                "{reviewComment}"
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
