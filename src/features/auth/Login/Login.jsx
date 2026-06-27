import React, { useState, useRef } from "react";
import loginImg from "../../../assets/login.png";
import { ArrowLeftIcon, Eye, EyeOff } from "lucide-react";
import Button from "../../../shared/components/ui/Button";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuthStore } from "../../../shared/store/authStore";
import { Toast } from "primereact/toast";
import { assets } from "../../../assets/assets";

const loginSchema = z.object({
  email: z.string().email("Invalid Email Address"),
  password: z
    .string()
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
      "Please Enter Valid Password",
    ),
});

export default function Login() {
  const toast = useRef(null);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    resolver: zodResolver(loginSchema),
  });

  const BaseUrl = import.meta.env.VITE_API_BASE_URL;

  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const response = await axios.post(
        `${BaseUrl}/api/Auth/Login`,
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
      if (!data.isSuccess) {
        toast.current?.show({
          severity: "error",
          summary: "Login Failed",
          detail: data.message || "Invalid credentials!",
          life: 3000,
        });
        return;
      }

      setAuth(
        data.token,
        {
          userId: data.userID,
          email: data.email,
          fullName: data.fullName,
          image: data.image,
        },
        data.role,
      );
      localStorage.removeItem("generatedTrip");

      // Wait one tick so Zustand persist has written the token to localStorage
      // before any re-fetches run (fixes race condition on login after logout)
      setTimeout(() => {
        queryClient.invalidateQueries();
      }, 50);

      toast.current?.show({
        severity: "success",
        summary: "Success",
        detail: data.message,
        life: 2000,
      });

      setTimeout(() => {
        const role = data.role?.toLowerCase();
        if (role === "admin") navigate("/admin");
        else navigate("/");
      }, 0);
    },
    onError: (error) => {
      console.error("Error:", error?.message);
      console.error("Error:", error?.message.data);
      console.error("Error:", error?.response.data);
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: error.response?.data?.message || "Something went wrong!",
        life: 3000,
      });
    },
  });

  const onLogin = (data) => {
    mutate(data);
  };

   const inputClass =
     "w-full px-5 py-3 text-[#003366] bg-[#F8FAFC] border border-[#E2E8F0] focus:outline-none focus:border-[#003366] placeholder:text-[#94A3B8] transition-all !rounded-full";

  const errorTextClass = "text-red-500 text-xs mt-1 ml-3";

  return (
    <>
      <Toast ref={toast} />
      <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-2">
        <div
          className="w-full max-w-7xl md:bg-white md:rounded-3xl md:shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
          style={{ height: "90vh" }}
        >
          {/* Left Side (Image) */}
          <div
            className="hidden md:block relative h-auto bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${loginImg})` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,51,102,1)_0%,rgba(0,51,102,0.6)_20%,rgba(0,51,102,0)_60%)] flex flex-col justify-between p-12 text-white">
              <div className="flex items-center">
                <img src={assets.logo1} className="w-10" />
                <span className="ps-3 text-[24px] font-bold">Masr Mate</span>
              </div>

              <div className="mb-10">
                <h1 className="text-5xl font-black mb-4 leading-tight">
                  <span className="block">Capturing</span>
                  <span className="block">Moments,</span>
                  <span className="block">Creating</span>
                  <span className="block">Memories</span>
                </h1>
                <p className="font-light text-[18px] text-[#FFFFFFE5] max-w-md">
                  Experience the magic of the Nile and the secrets of the
                  Pharaohs with your personal travel guide.
                </p>
              </div>

              <div>
                <p className="font-normal mb-5 text-[14px] text-[#FFFFFFB2]">
                  © 2026 Masr Mate. All rights reserved.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side (Form) */}
          <div className="col-span-1 p-6 py-5 sm:px-12 lg:px-24 flex flex-col justify-center md:bg-white h-full ">
            {/* Back Link */}
            <div className="flex justify-start w-full mb-8">
              <Link
                to={"/"}
                className="flex items-center text-[#64748B] hover:text-[#003366] transition-colors"
              >
                <ArrowLeftIcon size={14} />
                <span className="ms-2 text-sm font-medium">
                  back to website
                </span>
              </Link>
            </div>

            <div className="max-w-md mx-auto w-full ">
              <div className="mb-8">
                <h2 className="font-bold text-3xl text-[#0F172A] mb-2">
                  Welcome Back
                </h2>
                <p className="text-[#64748B] text-[16px] font-normal">
                  Log in to your EgyptGuide account
                </p>
              </div>

              {/* Social Buttons */}
              <div className="flex gap-3 mb-6">
                <button
                  type="button"
                  className="flex-1 px-4 py-3 rounded-full border border-[#E2E8F0] text-[#334155] text-[14px] font-medium flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  {/* Google Icon SVG */}
                  <svg className="w-5 h-5 me-2" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M18.8 10.2083C18.8 9.55834 18.7417 8.93334 18.6333 8.33334H10V11.8833H14.9333C14.7167 13.025 14.0667 13.9917 13.0917 14.6417V16.95H16.0667C17.8 15.35 18.8 13 18.8 10.2083Z"
                      fill="#4285F4"
                    />
                    <path
                      d="M9.99974 19.1667C12.4747 19.1667 14.5497 18.35 16.0664 16.95L13.0914 14.6417C12.2747 15.1917 11.2331 15.525 9.99974 15.525C7.61641 15.525 5.59141 13.9167 4.86641 11.75H1.81641V14.1167C3.32474 17.1083 6.41641 19.1667 9.99974 19.1667Z"
                      fill="#34A853"
                    />
                    <path
                      d="M4.86634 11.7417C4.68301 11.1917 4.57467 10.6083 4.57467 10C4.57467 9.39166 4.68301 8.80833 4.86634 8.25833V5.89166H1.81634C1.19134 7.125 0.833008 8.51666 0.833008 10C0.833008 11.4833 1.19134 12.875 1.81634 14.1083L4.86634 11.7417Z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M9.99974 4.48334C11.3497 4.48334 12.5497 4.95001 13.5081 5.86668L16.1331 3.24168C14.5414 1.74168 12.4747 0.833344 9.99974 0.833344C6.41641 0.833344 3.32474 2.89168 1.81641 5.89168L4.86641 8.25834C5.59141 6.09168 7.61641 4.48334 9.99974 4.48334Z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  className="flex-1 px-4 py-3 rounded-full border border-[#E2E8F0] text-[#334155] text-[14px] font-medium flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  {/* Apple Icon SVG */}
                  <svg className="w-5 h-5 me-2" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M14.2085 16.9C13.4085 17.6917 12.3918 18.6167 11.1585 18.6167C9.89179 18.6167 9.51679 17.8417 8.05013 17.8417C6.56679 17.8417 6.13346 18.6 4.93346 18.6167C3.72513 18.6333 2.61679 17.6167 1.76679 16.4C0.0501252 13.925 -1.25821 9.41666 0.508459 6.34999C1.38346 4.82499 2.95846 3.85833 4.66679 3.83333C5.95846 3.81666 7.17513 4.70833 7.96679 4.70833C8.75013 4.70833 10.2668 3.63333 11.8168 3.79166C13.3418 3.94999 14.5085 4.49999 15.3001 5.65833C12.3418 7.44166 12.8251 11.3333 15.7668 12.6167C15.1501 14.1833 14.3251 15.7417 13.3751 16.9H14.2085ZM11.2835 2.97499C11.9835 2.12499 12.4585 0.949994 12.3251 -0.225006C11.3168 -0.183339 10.1001 0.449994 9.37512 1.29999C8.72513 2.04999 8.15846 3.24999 8.30846 4.39999C9.43346 4.48333 10.5918 3.82499 11.2835 2.97499Z"
                      fill="#0F172A"
                    />
                  </svg>
                  Apple
                </button>
              </div>

              {/* Separator */}
              <div className="flex items-center justify-between my-6">
                <div className="h-px flex-1 bg-[#E2E8F0]"></div>
                <p className="px-4 text-[#94A3B8] text-[13px] font-medium uppercase tracking-wide">
                  Or continue with
                </p>
                <div className="h-px flex-1 bg-[#E2E8F0]"></div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit(onLogin)}
                className="w-full space-y-5"
              >
                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-1.5 ml-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="name@example.com"
                    className={`${inputClass} ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className={errorTextClass}>{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[14px] font-medium text-[#334155] mb-1.5 ml-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      {...register("password")}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter Your Password"
                      className={`${inputClass} ${errors.password ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-5 mb-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#003366] cursor-pointer"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className={errorTextClass}>{errors.password.message}</p>
                  )}
                </div>

                <div className="flex justify-between items-center pt-2 px-3">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      {...register("rememberMe")}
                      className="w-4 h-4 rounded border-gray-300 text-[#003366] focus:ring-[#003366]"
                    />
                    <span className="ms-2 text-[14px] text-[#475569]">
                      Remember me
                    </span>
                  </label>
                  <Link
                    to={"/auth/reset"}
                    className="text-[14px] font-semibold text-[#003366] hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  isLoading={isPending}
                  className="w-full rounded-full bg-[#003366] hover:bg-[#002244] text-white font-bold transition-colors"
                >
                  {isPending ? "Logging in" : "Login"}
                </Button>
              </form>

              <div className="text-center mt-6">
                <span className="text-[14px] text-[#475569]">
                  Don't Have an Account?{" "}
                  <Link
                    to={"/auth/register"}
                    className="font-bold text-[#003366] hover:underline"
                  >
                    Signup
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
