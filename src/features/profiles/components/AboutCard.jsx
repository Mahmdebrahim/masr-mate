import { Mail, Phone, User, Calendar, Briefcase, MapPin } from "lucide-react";

export default function AboutCard({ profileData }) {
  console.log(profileData)
  const joinDate = profileData?.createdAt
    ? new Date(profileData.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "June 2021";

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 ">
      {/* 🔹 Header Section */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-50">
        <div className="p-2 bg-[#003366]/5 rounded-lg text-[#003366]">
          <User size={24} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#003366] leading-tight">
            About Me
          </h3>
          <p className="text-xs text-[#94A3B8] font-medium mt-0.5">
            Personal Information & Details
          </p>
        </div>
      </div>

      {/* 🔹 Bio Text */}
      <div className="mb-8">
        <p className="text-[#475569] leading-relaxed whitespace-pre-line text-sm md:text-base">
          {profileData?.aboutMe ||
            "No biography provided yet. Tell us about yourself!"}
        </p>
      </div>

      {/* 🔹 Info Grid - Modern Cards Style */}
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
              title={profileData?.email}
            >
              {profileData?.email || "N/A"}
            </span>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <Phone size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Phone
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {profileData?.phone || "N/A"}
            </span>
          </div>
        </div>

        {/* Age / Gender (Combined for better layout if needed, or separate) */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <User size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Gender
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {profileData?.genderName || "Not Specified"}
            </span>
          </div>
        </div>

        {/* Role */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <Briefcase size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Role
            </span>
            <span className="text-sm font-semibold text-[#0F172A] capitalize">
              {profileData?.roleName || "Tourist"}
            </span>
          </div>
        </div>

        {/* Joined Date */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <Calendar size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Joined
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {joinDate}
            </span>
          </div>
        </div>

        {/* Location/Country (If available in profileData, otherwise placeholder) */}
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#F8FAFC] border border-gray-100 hover:border-[#003366]/20 transition-colors group">
          <div className="p-2 bg-white rounded-lg shadow-sm text-[#003366] group-hover:bg-[#003366] group-hover:text-white transition-colors">
            <MapPin size={18} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
              Location
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {profileData?.country || "Egypt"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
