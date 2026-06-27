import { BadgeCheck, MapPin } from "lucide-react";
import { Rating } from "primereact/rating";

export default function CompanionHero({ companionData }) {
  if (!companionData) return null;

  const trimmedImageUrl = companionData.data.imageUrl?.trim() || "";
  const isVerified = companionData.data.verficationStatus === "verified";
  
  return (
    <div className="w-full p-6 md:p-8  mb-8 transition-all  relative overflow-hidden">
      {/* Premium backdrop glow for visual appeal */}
      <div className="absolute -right-16 -top-16 w-64 h-64 bg-linear-to-bl from-[#C5A059]/5 to-transparent rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        {/* Profile Image Column */}
        <div className="relative shrink-0">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[#F5F7F8] bg-gray-100 shadow-md overflow-hidden">
            {trimmedImageUrl ? (
              <img
                src={trimmedImageUrl}
                alt={companionData.data.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-[#003366] to-[#002244] flex items-center justify-center text-white text-3xl font-bold">
                {companionData.data.fullName?.charAt(0)}
              </div>
            )}
          </div>

          {/* Verification Badge */}
          {isVerified && (
            <div className="absolute bottom-1 right-1 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-md border-2 border-white">
              <BadgeCheck className="w-5 h-5 text-blue-700" />
            </div>
          )}
        </div>

        {/* Content Column */}
        <div className="flex-1 text-center md:text-left space-y-3">
          {/* Role & Verification Badges */}
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-2">
            {companionData.data.role === "guide" ? (
              <>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#003366]/10 text-[#003366] border border-[#003366]/20 self-center">
                  Licensed Tour Guide
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#FBB03B]/10 text-[#FBB03B] border border-[#FBB03B]/20 self-center">
                  Verified Local Expert
                </span>
              </>
            ) : (
              <>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#003366]/10 text-[#003366] border border-[#003366]/20 self-center">
                  Verified Companion
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/20 self-center">
                  Local Mate
                </span>
              </>
            )}

            {/* Active Status Badge with Pulse effect */}
            {companionData.data.status === "active" && (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-green-100 text-green-700 self-center flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Active
              </span>
            )}
          </div>

          {/* Full Name */}
          <h1 className="text-2xl md:text-3xl font-bold text-[#003366]">
            {companionData.data.fullName}
          </h1>

          {/* Location & Rating */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-[#003366]" /> Based in{" "}
              {companionData.data.cityName}
            </span>

            <span className="w-1 h-1 rounded-full bg-slate-300 hidden md:block" />

            <div className="flex items-center gap-1.5">
              <div className="custom-gold-rating">
                <Rating
                  value={companionData.data.rating}
                  readOnly
                  cancel={false}
                  stars={5}
                  className="text-sm"
                />
              </div>
              <span className="font-bold text-slate-800 text-xs">
                {companionData.data.rating?.toFixed(1)} (
                {companionData.data.reviewsNumber} reviews)
              </span>
            </div>
          </div>

          {/* Languages spoken */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            <div className="px-3.5 py-1.5 rounded-full border border-slate-100 bg-[#F8FAFC] text-[12px] font-bold text-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#003366]" />
              <span>Primary Language: {companionData.data.languageName}</span>
              <span className="text-[10px] font-bold text-slate-400 bg-white border border-slate-100 px-1.5 py-0.5 rounded capitalize">
                {companionData.data.proficiencyLevel}
              </span>
            </div>

            <div className="px-3.5 py-1.5 rounded-full border border-slate-100 bg-[#F8FAFC] text-[12px] font-bold text-slate-700 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#003366]" />
              <span>Native Language: Arabic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}