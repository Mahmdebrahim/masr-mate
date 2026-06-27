import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../../shared/components/ui/Button";
import resetImg from "../../../assets/ResetPass.png";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Toast } from "primereact/toast";
import { assets } from "../../../assets/assets";
import { ArrowLeftIcon, ArrowRight } from "lucide-react";

export default function ResetPassword() {
  const toast = useRef(null);
  const navigate = useNavigate();

  const resetSchema = z.object({
    email: z.string().email("Invalid Email Address"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(resetSchema),
  });
  const BaseUrl = import.meta.env.VITE_API_BASE_URL;

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const response = await axios.post(
        `${BaseUrl}/api/Auth/SendCode`,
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
      localStorage.setItem("resetEmail", getValues("email"));
      toast.current?.show({
        severity: "success",
        summary: "Success",
        detail: "Reset code sent to your email.",
        life: 2000,
      });
      setTimeout(() => navigate("/auth/verify"), 2000);
    },
    onError: (error) => {
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: error.response?.data?.message || "Something went wrong!",
        life: 3000,
      });
    },
  });

  const sendEmail = (formData) => {
    mutate({ email: formData.email });
  };

  const inputClass =
    "w-full px-5 py-3 text-[#003366] bg-[#F8FAFC] border border-[#E2E8F0] focus:outline-none focus:border-[#003366] placeholder:text-[#94A3B8] transition-all !rounded-full";

  const errorTextClass = "text-red-500 text-xs mt-1 ml-2";

  return (
    <>
      <Toast ref={toast} />
      <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4 lg:p-0">
        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 h-[85vh] lg:h-[90vh]">
          {/* Left Side (Image) */}
          <div
            className="hidden md:block relative h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${resetImg})` }}
          >
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,51,102,1)_0%,rgba(0,51,72,0.7)_30%,rgba(0,51,92,0.2)_100%)] flex flex-col justify-between p-12 text-white">
              {/* Logo Area */}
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

              {/* Text Content - Moved slightly up to fill space better */}
              <div className="mb-12 z-10">
                <h1 className="text-5xl lg:text-6xl font-black mb-6 leading-tight">
                  <span className="block">Recover Your</span>
                  <span className="block">Access & Continue</span>
                  <span className="block">Your Journey</span>
                </h1>
                <p className="font-light text-lg lg:text-xl text-[#FFFFFFE5] max-w-md leading-relaxed">
                  Don't let a forgotten password stop your exploration. We're
                  here to help you get back on track.
                </p>
              </div>

              {/* Footer Copyright */}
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
              {/* Header Section */}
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

                <h2 className="font-bold text-3xl lg:text-4xl text-[#0F172A] mb-3">
                  Forgot Password?
                </h2>
                <p className="text-[#64748B] text-base lg:text-lg">
                  Enter your email and we'll send you a reset code.
                </p>
              </div>

              {/* Form Section */}
              <form
                onSubmit={handleSubmit(sendEmail)}
                className="w-full space-y-6"
              >
                <div>
                  <label className="block text-sm font-semibold text-[#334155] mb-2 ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="name@example.com"
                    className={`${inputClass} ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className={errorTextClass}>{errors.email.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  icon={ArrowRight}
                  className="w-full rounded-full"
                >
                  {isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      Sending...
                    </span>
                  ) : (
                    "Send Reset Code"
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
    </>
  );
}
