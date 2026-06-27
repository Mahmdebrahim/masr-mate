import { MapPin, Mail, Phone, Calendar, UserCircle, Pencil } from "lucide-react";
import defaultAvatar from "../../../assets/girl.png"; 
import Button from "../../../shared/components/ui/Button"; 

export default function ProfileHeader({ profileData, onEditClick }) {
  const avatarImage = profileData?.imageUrl
    ? profileData.imageUrl.trim()
    : defaultAvatar;
  const joinDate = profileData?.createdAt
    ? new Date(profileData.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "N/A";

  return (
    <div className="w-full p-6 md:p-8  mb-8">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        {/* Avatar Section */}
        <div className="relative shrink-0">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[#F5F7F8] shadow-md overflow-hidden bg-gray-100">
            <img
              src={avatarImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="flex-1 text-center md:text-left space-y-3">
          <div className="flex flex-col md:flex-row md:items-center gap-3 justify-center md:justify-start">
            <h1 className="text-2xl md:text-3xl font-bold text-[#003366]">
              {profileData?.fullName || "User Name"}
            </h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-[#003366]/10 text-[#003366] border border-[#003366]/20 self-center">
              {profileData?.roleName || "Tourist"}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide self-center ${
                profileData?.statusName === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {profileData?.statusName || "Offline"}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} /> {profileData?.country || "Egypt"}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={14} /> Joined {joinDate}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-[#64748B] pt-2">
            <span className="flex items-center gap-1.5">
              <Mail size={14} /> {profileData?.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={14} /> {profileData?.phone || "N/A"}
            </span>
          </div>
        </div>

        {/* Action Button (Desktop) */}
        <div className="hidden md:block shrink-0">
          <Button
            variant="secondary"
            icon={Pencil}
            size="sm"
            onClick={onEditClick}
            className="rounded-full px-6"
          >
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Mobile Edit Button */}
      <div className="md:hidden mt-6 w-full">
        <Button
          variant="secondary"
          fullWidth
          onClick={onEditClick}
          className="rounded-full"
        >
          Edit Profile
        </Button>
      </div>
    </div>
  );
}
