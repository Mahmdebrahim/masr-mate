import React from "react";
import confirmedImg from "../../../assets/confirmed.png";
import { Link } from "react-router-dom";
import Button from "../../../shared/components/ui/Button";
import { assets } from "../../../assets/assets";
import { ArrowRight } from "lucide-react";
import RouteGuard from "../../../router/RouteGuard";

export default function Confirmed() {
  return (
    <RouteGuard requiredKey="passwordResetDone" redirectTo="/auth/login">
      <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4 lg:p-0">
        {/* Main Card Container - Same as Login & Reset */}
        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 h-[85vh] lg:h-[90vh]">
          {/* Left Side (Image) */}
          <div
            className="hidden md:block relative h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${confirmedImg})` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,51,102,1)_0%,rgba(0,51,102,0.7)_30%,rgba(0,51,102,0.2)_100%)] flex flex-col justify-between p-12 text-white">
              {/* Logo */}
              <div className="flex items-center z-10">
                <img
                  src={assets.logo1}
                  className="w-12 h-12 object-contain"
                  alt="logo"
                />
                <span className="ps-3 text-2xl font-bold tracking-wide">
                  Masr Mate
                </span>
              </div>

              {/* Content */}
              <div className="mb-12 z-10">
                <h1 className="text-5xl lg:text-6xl font-black mb-6 leading-tight">
                  <span className="block">Password Reset</span>
                  <span className="block">Successful</span>
                </h1>
                <p className="font-light text-lg lg:text-xl text-[#FFFFFFE5] max-w-md leading-relaxed">
                  Your security is our priority. Your password has been updated,
                  and you can now log in to continue planning your next
                  adventure.
                </p>
              </div>

              {/* Footer */}
              <div className="z-10">
                <p className="font-normal text-sm text-[#FFFFFFB2]">
                  © 2024 Egypt Companion. All rights reserved.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side (Content) */}
          <div className="col-span-1 flex flex-col justify-center items-center bg-white h-full w-full px-6 sm:px-12 lg:px-16 xl:px-24">
            <div className="w-full max-w-md space-y-8 text-center">
              {/* Success Icon */}
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-[#ECFDF5] flex items-center justify-center mb-6 shadow-sm">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 70 70"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M30.1 51.1L54.775 26.425L49.875 21.525L30.1 41.3L20.125 31.325L15.225 36.225L30.1 51.1ZM35 70C30.1583 70 25.6083 69.0813 21.35 67.2438C17.0917 65.4062 13.3875 62.9125 10.2375 59.7625C7.0875 56.6125 4.59375 52.9083 2.75625 48.65C0.91875 44.3917 0 39.8417 0 35C0 30.1583 0.91875 25.6083 2.75625 21.35C4.59375 17.0917 7.0875 13.3875 10.2375 10.2375C13.3875 7.0875 17.0917 4.59375 21.35 2.75625C25.6083 0.91875 30.1583 0 35 0C39.8417 0 44.3917 0.91875 48.65 2.75625C52.9083 4.59375 56.6125 7.0875 59.7625 10.2375C62.9125 13.3875 65.4062 17.0917 67.2438 21.35C69.0813 25.6083 70 30.1583 70 35C70 39.8417 69.0813 44.3917 67.2438 48.65C65.4062 52.9083 62.9125 56.6125 59.7625 59.7625C56.6125 62.9125 52.9083 65.4062 48.65 67.2438C44.3917 69.0813 39.8417 70 35 70Z"
                      fill="#10B981"
                    />
                  </svg>
                </div>
              </div>

              {/* Text Content */}
              <div>
                <h2 className="font-bold text-3xl lg:text-4xl text-gray-800 mb-4">
                  Password Reset Successful
                </h2>
                <p className="text-[#64748B] text-base lg:text-lg leading-relaxed">
                  Your security is our priority. Your password has been updated,
                  and you can now log in to continue planning your next
                  adventure.
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <Link to={"/auth/login"} className="block w-full">
                  <Button
                    className="w-full rounded-full"
                    onClick={() => {
                      localStorage.removeItem("passwordResetDone");
                    }}
                  >
                    <div className="flex items-center justify-center">
                      <span className="me-2">Back to Login</span>
                      <ArrowRight />
                    </div>
                  </Button>
                </Link>
              </div>

              {/* Footer Link */}
              <div className="pt-6">
                <span className="text-sm text-[#475569]">
                  Need Help?{" "}
                  <Link
                    to={"/contact-us"}
                    className="font-bold text-[#003366] hover:underline hover:text-[#002244] transition-colors"
                  >
                    Contact Support
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </RouteGuard>
  );
}
