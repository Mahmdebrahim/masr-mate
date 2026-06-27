import React, { useState, useRef } from "react";
import confirmImg from "../../../assets/confirm.png";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield } from "lucide-react";
import Button from "../../../shared/components/ui/Button";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Toast } from "primereact/toast";
import { assets } from "../../../assets/assets";
import { ArrowLeftIcon } from "lucide-react";
import RouteGuard from "../../../router/RouteGuard";

export default function ConfirmPass() {
  const toast = useRef(null);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const loginSchema = z
    .object({
      NewPassword: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
          "Please Enter Correct Password..!",
        ),
      ConfirmPassword: z.string().nonempty("Confirm password is required"),
    })
    .refine((data) => data.NewPassword === data.ConfirmPassword, {
      message: "Passwords do not match",
      path: ["ConfirmPassword"],
    });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      NewPassword: "",
      ConfirmPassword: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const BaseUrl = import.meta.env.VITE_API_BASE_URL;

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const response = await axios.post(
        `${BaseUrl}/api/Auth/UpdatePassword`,
        data,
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
      localStorage.removeItem("resetEmail");
      toast.current?.show({
        severity: "success",
        summary: "Success",
        detail: "Password Changed successfully!",
        life: 2000,
      });

      setTimeout(() => {
        localStorage.setItem("passwordResetDone", "true");
        localStorage.removeItem("resetEmail");
        localStorage.removeItem("codeVerified");
        navigate("/auth/login");
      }, 2000);
    },
    onError: (error) => {
      console.error("Error:", error?.response?.data?.message || error.message);
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: error?.response?.data?.message || "Invalid credentials!",
        life: 2000,
      });
    },
  });

  const confirmPass = (data) => {
    const email = localStorage.getItem("resetEmail");

    mutate({
      email: email,
      NewPassword: data.NewPassword,
      ConfirmPassword: data.ConfirmPassword,
    });
  };

  const calculateStrength = (password) => {
    let score = 0;
    if (!password) return score;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const passwordValue = watch("NewPassword", "");
  const strength = calculateStrength(passwordValue);

  const strengthLabels = ["Weak", "Fair", "Good", "Strong"];
  const strengthColors = [
    "bg-red-400",
    "bg-orange-400",
    "bg-yellow-400",
    "bg-green-500",
  ];

  const inputClass =
    "w-full px-5 py-3 text-[#003366] bg-[#F8FAFC] border border-[#E2E8F0] focus:outline-none focus:border-[#003366] placeholder:text-[#94A3B8] transition-all !rounded-full";

  const errorTextClass = "text-red-500 text-xs mt-1 ml-2";

  return (
    <>
      <Toast ref={toast} />

      <RouteGuard requiredKey="codeVerified" redirectTo="/auth/verify">
        <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4 lg:p-0">
          {/* Main Card Container */}
          <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 h-[85vh] lg:h-[90vh]">
            {/* Left Side (Image) */}
            <div
              className="hidden md:block relative h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${confirmImg})` }}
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
                    <span className="block">Secure Your</span>
                    <span className="block">Journey</span>
                  </h1>
                  <p className="font-light text-lg lg:text-xl text-[#FFFFFFE5] max-w-md leading-relaxed">
                    "The journey of a thousand miles begins with a single secure
                    step." Create a strong password to protect your account.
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
              <div className="w-full max-w-md space-y-6">
                {/* Header & Back Link */}
                <div className="text-center md:text-left">
                  <Link
                    to={"/auth/login"}
                    className="inline-flex items-center text-[#64748B] hover:text-[#003366] transition-colors mb-6"
                  >
                    <ArrowLeftIcon size={16} className="" />
                    <span className="ms-2 text-sm font-medium">
                      Back to Login
                    </span>
                  </Link>

                  <h2 className="font-bold text-3xl lg:text-4xl text-[#0F172A] mb-2">
                    Reset Password
                  </h2>
                  <p className="text-[#64748B] text-base lg:text-lg">
                    Enter a new password to reset your account access.
                  </p>
                </div>

                {/* Form */}
                <form
                  onSubmit={handleSubmit(confirmPass)}
                  className="w-full space-y-5"
                >
                  {/* New Password Field */}
                  <div>
                    <label className="block text-sm font-semibold text-[#334155] mb-1.5 ml-1">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        {...register("NewPassword")}
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Your Password"
                        className={`${inputClass} ${errors.NewPassword ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#003366] transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                    {errors.NewPassword && (
                      <p className={errorTextClass}>
                        {errors.NewPassword.message}
                      </p>
                    )}

                    {/* Strength Meter */}
                    {passwordValue && (
                      <div className="mt-3 px-1">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                            Strength:{" "}
                            <span
                              className={`${strength > 0 ? "text-gray-900" : "text-gray-400"}`}
                            >
                              {strengthLabels[strength - 1] || "Too Short"}
                            </span>
                          </span>
                        </div>

                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex gap-1">
                          {[1, 2, 3, 4].map((step) => (
                            <div
                              key={step}
                              className={`h-full flex-1 transition-all duration-500 ${
                                strength >= step
                                  ? strengthColors[strength - 1]
                                  : "bg-gray-200"
                              }`}
                            />
                          ))}
                        </div>

                        <div className="w-full p-2 mt-2 rounded-lg bg-[#F4F1EA80] flex items-start gap-2">
                          <Shield className="text-gray-800" />
                          <p className="text-[11px] font-medium text-[#003366] leading-relaxed">
                            Passwords must be at least 8 characters and include
                            a mix of letters, numbers, and symbols.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Confirm Password Field */}
                  <div>
                    <label className="block text-sm font-semibold text-[#334155] mb-1.5 ml-1">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        id="confirm-password"
                        {...register("ConfirmPassword")}
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm Your Password"
                        className={`${inputClass} ${errors.ConfirmPassword ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#003366] transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                    {errors.ConfirmPassword && (
                      <p className={errorTextClass}>
                        {errors.ConfirmPassword.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-full mt-4"
                  >
                    {isPending ? (
                      <span className="flex items-center justify-center gap-2">
                        Updating...
                      </span>
                    ) : (
                      "Update Password"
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
    </>
  );
}
