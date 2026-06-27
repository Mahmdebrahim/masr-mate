import React, { useEffect, useState } from "react";
import { assets } from "../../../../src/assets/assets.js";
import Button from "../../../shared/components/ui/Button.jsx";
import { useFetch } from "../../../../src/hooks/useCustomQuery.js";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  Pencil,
  TimerReset,
  Phone,
  ShieldCheck,
  Flag,
  MapPin,
  Star,
  Clock,
  Calendar,
  Mail,
  UserCheck,
  Globe,
  Briefcase,
  CheckCircle,
  Lock,
  CreditCard,
} from "lucide-react";
import { Triangle } from "react-loader-spinner";
import Settings from "../Settings/Settings.jsx";
import { useAuthStore } from "../../../shared/store/authStore.js";

export default function Profile() {
  const [editVisible, setEditVisible] = useState(false);
  const { role, user } = useAuthStore();
  const navigate = useNavigate();

  let endpoint = ""; 

  if (role === "Companion") {
    endpoint = "/api/Profile/GetProfileCompanion";
  } else if (role === "Guide") {
    endpoint = "/api/Profile/GetProfileTour-guide";
  }
  const isCompanion =
    typeof role === "string" && role.toLowerCase() === "companion";

  const {
    data: profile,
    isLoading,
    isError,
    error,
  } = useFetch(["profile", role], endpoint);

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className=" p-8 md:p-12 text-center max-w-lg w-full animate-fadeIn">
          {/* Icon Container */}
          <div className="mx-auto w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          {/* Title & Message */}
          <h3 className="text-2xl font-black text-[#003366] mb-3">
            Oops! Something went wrong
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            {
              "We couldn't load the profile details. This might be a connection issue or an invalid link."
            }
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.history.back()}
              variant="primary"
              className="rounded-full"
            >
              Go Back
            </Button>
            <Button
              onClick={() => window.location.reload()}
              variant="secondary"
              className="rounded-full"
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-white">
        <Triangle
          height={80}
          width={80}
          radius={9}
          color="#003366"
          ariaLabel="audio-loading"
          wrapperStyle={{}}
          wrapperClass=""
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* ── Header Card ── */}
      <div className="">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
            {/* Avatar */}
            <div className="relative shrink-0">
              <img
                src={profile?.imageUrl || assets.man}
                alt={profile?.fullName}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg"
              />
              {profile?.verificationStatusName === "verified" && (
                <div className="absolute bottom-1 right-1 bg-blue-600 text-white rounded-full p-1.5 border-2 border-white shadow-sm">
                  <CheckCircle size={16} />
                </div>
              )}
            </div>

            {/* Info Center */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 mb-3">
                <span className="text-xs font-bold px-3 py-1 rounded-full border border-gray-200 bg-gray-50 text-gray-600 uppercase tracking-wide">
                  {profile?.roleName === "guide"
                    ? "Licensed Tour Guide"
                    : "Companion"}
                </span>
                {profile?.verificationStatusName === "verified" && (
                  <span className="text-xs font-bold px-3 py-1 rounded-full border border-amber-200 bg-amber-50 text-amber-600 uppercase tracking-wide">
                    Verified Expert
                  </span>
                )}
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700 uppercase tracking-wide">
                  {profile?.statusName}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-black text-[#003366] mb-2">
                {profile?.fullName}
              </h1>

              <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-sm text-gray-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-gray-400" />
                  Based in {profile?.cityName}
                </span>
                {profile?.rating && (
                  <span className="flex items-center gap-1.5 text-amber-500">
                    <Star size={16} fill="currentColor" />
                    {profile.rating}
                  </span>
                )}
                {profile?.languages?.slice(0, 2).map((lang, i) => (
                  <span key={i} className="hidden sm:flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                    {lang.languageName}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <Button
                onClick={() => {
                  isCompanion
                    ? navigate(
                        `/companions/${user.userId}?isCompanion=${isCompanion}`,
                      )
                    : navigate(
                        `/companions/${user.userId}?isCompanion=${isCompanion}`,
                      );
                }}
                variant="secondary"
                size="md"
                icon={Eye}
                className="rounded-full border-gray-200 text-gray-600 hover:bg-gray-50 w-full sm:w-auto justify-center"
              >
                View Public
              </Button>
              <Button
                variant="primary"
                size="md"
                icon={Pencil}
                className="rounded-full bg-[#003366] hover:bg-[#002244] text-white w-full sm:w-auto justify-center"
                onClick={() => setEditVisible(true)}
              >
                Edit Profile
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Body Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── LEFT COLUMN (Main Info) ── */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* About Section */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <UserCheck size={20} />
              </div>
              <h2 className="text-lg font-bold text-[#003366]">About Me</h2>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              {profile?.aboutMe}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <InfoCell
                icon={<Mail size={14} />}
                label="EMAIL"
                value={profile?.email}
              />
              <InfoCell
                icon={<Phone size={14} />}
                label="PHONE"
                value={profile?.phone}
              />
              <InfoCell
                icon={<UserCheck size={14} />}
                label="AGE"
                value={profile?.age ? `${profile.age} Years` : "—"}
              />
              <InfoCell
                icon={<span className="text-xs font-bold">$</span>}
                label="HOURLY RATE"
                value={`$${profile?.hourlyRate}`}
              />
              <InfoCell
                icon={<span className="text-xs font-bold">$</span>}
                label="DAILY RATE"
                value={`$${profile?.dailyRate}`}
              />
              <InfoCell
                icon={<Briefcase size={14} />}
                label="EXPERIENCE"
                value={`${profile?.yearsExperience} Years`}
              />
            </div>
          </div>

          {/* Languages Section */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <Globe size={20} />
              </div>
              <h2 className="text-lg font-bold text-[#003366]">Languages</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {profile?.languages?.map((lang, idx) => (
                <span
                  key={idx}
                  className="bg-gray-50 text-gray-700 text-sm font-semibold px-4 py-2 rounded-full border border-gray-200 flex items-center gap-2"
                >
                  {lang.languageName}
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span className="text-gray-400 text-xs capitalize">
                    {lang.proficiencyLevel}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN (Sidebar) ── */}
        <div className="flex flex-col gap-8">
          {/* Pricing Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              Pricing Options
            </p>
            <div className="flex items-end gap-6 mb-6">
              <div>
                <p className="text-xs text-gray-400 font-bold mb-1">Per Hour</p>
                <p className="text-3xl font-black text-[#003366]">
                  ${profile?.hourlyRate}
                </p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div>
                <p className="text-xs text-gray-400 font-bold mb-1">Per Day</p>
                <p className="text-3xl font-black text-[#003366]">
                  ${profile?.dailyRate}
                </p>
              </div>
            </div>
            <Button
              variant="primary"
              fullWidth
              className="rounded-full bg-[#003366] hover:bg-[#002244] text-white py-3 font-bold"
              icon={Pencil}
              onClick={() => setEditVisible(true)}
            >
              Update Pricing
            </Button>
          </div>

          {/* Verification Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck size={18} className="text-green-600" />
              <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
                Verification
              </h3>
            </div>
            <div className="flex items-center gap-3 mb-4 p-3 bg-green-50 rounded-xl border border-green-100">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-bold text-green-700 capitalize">
                {profile?.verificationStatusName}
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Your account is fully verified. You have access to instant payouts
              and priority search listing.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">
              Quick Stats
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <StatMini
                icon={<TimerReset size={16} className="text-blue-500" />}
                label="Experience"
                value={`${profile?.yearsExperience}+ yrs`}
              />
              <StatMini
                icon={<Star size={16} className="text-amber-500" />}
                label="Rating"
                value={profile?.rating ?? "—"}
              />
              <StatMini
                icon={<MapPin size={16} className="text-red-400" />}
                label="Location"
                value={profile?.cityName}
              />
              <StatMini
                icon={<Flag size={16} className="text-green-500" />}
                label="Country"
                value={profile?.country}
              />
            </div>
          </div>
        </div>
      </div>

      <Settings visible={editVisible} onHide={() => setEditVisible(false)} />
    </div>
  );
}

/* ── Small helpers ── */

function InfoCell({ icon, label, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
      <div className="flex items-center gap-1 text-gray-400 mb-1">
        {icon}
        <p className="text-[10px] font-bold uppercase tracking-wider">
          {label}
        </p>
      </div>
      <p className="text-sm font-semibold text-gray-800 truncate">{value}</p>
    </div>
  );
}

function StatMini({ icon, label, value }) {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 rounded-xl p-3 border border-gray-100 text-center">
      {icon}
      <p className="text-xs text-gray-400 mt-1">{label}</p>
      <p className="text-sm font-bold text-gray-800">{value}</p>
    </div>
  );
}
