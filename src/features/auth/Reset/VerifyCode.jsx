import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../../shared/components/ui/Button";
import resetImg from "../../../assets/ResetPass.png"; 
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { assets } from "../../../assets/assets";
import { ArrowLeftIcon, MailCheckIcon } from "lucide-react";
import RouteGuard from "../../../router/RouteGuard";

export default function VerifyCode() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputs = useRef([]);
  const navigate = useNavigate();

  const BaseUrl = import.meta.env.VITE_API_BASE_URL;

  const { mutate, isPending } = useMutation({
    mutationFn: async (formData) => {
      const response = await axios.post(
        `${BaseUrl}/api/Auth/VerifyCode`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      return response.data;
    },
    onSuccess: (data) => {
      console.log("SUCCESS:", data);
       localStorage.setItem("codeVerified", "true"); 
       navigate("/auth/confirm");
    },
    onError: (error) => {
      console.log("ERROR:", error?.response?.data || error.message);
    },
  });

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").slice(0, 6).split("");
    const newCode = ["", "", "", "", "", ""];
    pasted.forEach((char, i) => {
      if (/^\d$/.test(char)) newCode[i] = char;
    });
    setCode(newCode);
    const lastFilled = pasted.length < 6 ? pasted.length : 5;
    inputs.current[lastFilled]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length < 6) return;

    const formData = new FormData();
    formData.append("code", fullCode);

    const email = localStorage.getItem("resetEmail");

    mutate({
      email: email,
      code: fullCode,
    });
  };

  const isComplete = code.every((d) => d !== "");

  return (
    <RouteGuard requiredKey="resetEmail" redirectTo="/auth/reset">
      <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4 lg:p-0">
        {/* Main Card Container - Same as Login */}
        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 h-[85vh] lg:h-[90vh]">
          {/* Left Side (Image) */}
          <div
            className="hidden md:block relative h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${resetImg})` }}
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
                  <span className="block">One Step Away</span>
                  <span className="block">From Reclaiming</span>
                  <span className="block">Your Journey</span>
                </h1>
                <p className="font-light text-lg lg:text-xl text-[#FFFFFFE5] max-w-md leading-relaxed">
                  Enter the verification code we sent to your email to continue
                  resetting your password and explore the ancients.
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

          {/* Right Side (Form) */}
          <div className="col-span-1 flex flex-col justify-center items-center bg-white h-full w-full px-6 sm:px-12 lg:px-16 xl:px-24">
            <div className="w-full max-w-md space-y-8">
              {/* Header & Back Link */}
              <div className="text-center md:text-left">
                <Link
                  to={"/auth/login"}
                  className="inline-flex items-center text-[#64748B] hover:text-[#003366] transition-colors mb-8"
                >
                  <ArrowLeftIcon size={16} />
                  <span className="ms-2 text-sm font-medium">
                    Back to Login
                  </span>
                </Link>

                <div className="mb-2 flex justify-center md:justify-start">
                  {/* Icon Box */}
                  <div className="w-12 h-12 rounded-xl bg-[#F4F1EA] flex items-center justify-center mb-4">
                    <MailCheckIcon className="text-gray-800" />
                  </div>
                </div>

                <h2 className="font-bold text-3xl lg:text-4xl text-[#0F172A] mb-3">
                  Check Your Email
                </h2>
                <p className="text-[#64748B] text-base lg:text-lg">
                  We sent a 6-digit verification code to your email address.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="w-full space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#334155] mb-3 ml-1">
                    Verification Code
                  </label>

                  {/* Code Inputs Grid */}
                  <div
                    className="flex gap-2 sm:gap-3 justify-between mb-2"
                    onPaste={handlePaste}
                  >
                    {code.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => (inputs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(e.target.value, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className={`w-full aspect-square text-center text-xl font-bold bg-[#F8FAFC] rounded-xl border-2 transition-all duration-200 focus:outline-none
                        ${
                          digit
                            ? "border-[#003366] text-[#003366] ring-2 ring-[#003366]/20"
                            : "border-[#E2E8F0] text-[#0F172A]"
                        }
                        focus:border-[#003366] focus:ring-2 focus:ring-[#003366]/20`}
                      />
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <p className="text-[13px] text-[#94A3B8]">
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        className="text-[#003366] font-semibold hover:underline hover:text-[#002244] transition-colors"
                        onClick={() => console.log("Resend code")}
                      >
                        Resend
                      </button>
                    </p>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isPending || !isComplete}
                  className="w-full rounded-full disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      Verifying...
                    </span>
                  ) : (
                    "Verify Code"
                  )}
                </Button>
              </form>

              {/* Footer Link */}
              <div className="text-center pt-4">
                <span className="text-sm text-[#475569]">
                  Remember your password?{" "}
                  <Link
                    to={"/auth/login"}
                    className="font-bold text-[#003366] hover:underline hover:text-[#002244] transition-colors"
                  >
                    Sign In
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
