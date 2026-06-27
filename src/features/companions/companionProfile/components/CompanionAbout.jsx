import { BookOpenText, Phone, Mail, User, DollarSign, Briefcase, MapPin } from "lucide-react";

export default function CompanionAbout({ companionData }) {
  if (!companionData) return null;

  const isGuide = companionData.data.role === "guide";
  const firstName = companionData.data.fullName?.split(" ")[0] || "Companion";

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 transition-all">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
        <div className="p-2 bg-[#003366]/5 rounded-lg text-[#003366]">
          <BookOpenText size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#003366] leading-tight">
            About {firstName}
          </h3>
          <p className="text-xs text-[#94A3B8] font-medium mt-0.5">
            Companion Biography & Detailed Information
          </p>
        </div>
      </div>

      {/* Bio Text */}
      <div className="mb-8">
        <p className="text-[#475569] leading-relaxed whitespace-pre-line text-sm md:text-base">
          {companionData.data.aboutMe ||
            `Welcome to my profile! I am a passionate and dedicated ${
              isGuide ? "licensed tour guide" : "local companion"
            } based in the beautiful city of ${companionData.data.cityName}. I am always delighted to share our rich Egyptian heritage, exquisite cultural traditions, and finest local experiences with visitors from all around the world.`}
        </p>
      </div>

      {/* Info Grid - Modern Cards Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Email */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <Mail size={18} />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Email
            </span>
            <span
              className="text-sm font-semibold text-[#0F172A] break-all truncate"
              title={companionData.data.email}
            >
              {companionData.data.email || "Not Shared"}
            </span>
          </div>
        </div>

        {/* Phone */}
        {/* <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <Phone size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Phone
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {companionData.data.phone || "Not Shared"}
            </span>
          </div>
        </div> */}

        {/* Age */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <User size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Age
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {companionData.data.age} Years
            </span>
          </div>
        </div>

        {/* Hourly Rate */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <DollarSign size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Hourly Rate
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              ${companionData.data.hourlyRate}
            </span>
          </div>
        </div>

        {/* Daily Rate */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <DollarSign size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Daily Rate
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              $
              {companionData.data.dailyRate ||
                companionData.data.hourlyRate * 6}
            </span>
          </div>
        </div>

        {/* Experience or Location */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            {isGuide ? <Briefcase size={18} /> : <MapPin size={18} />}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              {isGuide ? "Experience" : "Location"}
            </span>
            <span className="text-sm font-semibold text-[#0F172A] capitalize">
              {isGuide
                ? `${companionData.data.yearsExperience} Years`
                : companionData.data.cityName}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
