import React, { useState, useRef } from "react";
import registerImg from "../../../assets/Register.png";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Toast } from "primereact/toast";
import Button from "../../../shared/components/ui/Button";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Tourist from "./Tourist";
import TourGuideMultiStep from "../Register/Tour_Guide/TourGuideMultiStep";
import CompanionMultiStep from "./Companion/CompanionMultiStep";
import { assets } from "../../../assets/assets";
import { ArrowLeftIcon } from "lucide-react";

// validation
const basicSchema = z.object({
  fullName: z.string().min(3, "must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8)
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
      "must contain uppercase, lowercase, number and special character",
    ),
  phone: z.string().min(10, "Phone number is required"),
  country: z.string().min(2, "Country is required"),
  genderId: z.coerce.string().min(1, "Gender is required"),
  birthDay: z.coerce.string().min(1, "Day is required"),
  birthMonth: z.coerce.string().min(1, "Month is required"),
  birthYear: z.coerce.string().min(4, "Year is required"),
  aboutMe: z.string().min(1, "About Me is required"),
  Image: z.any(),
});

const professionalSchema = z.object({
  CityId: z.coerce.string().min(1, "City is required"),
  language: z.coerce.string().min(1, "Language is required"),
  profeciency: z.coerce.string().min(1, "Proficiency is required"),
  dailyRate: z.coerce.string().min(1, "Daily Rate is required"),
  hourlyRate: z.coerce.string().min(1, "Hourly Rate is required"),
  FrontIDUrl: z.any().refine((f) => f?.length > 0, "Front ID is required"),
  BackIDUrl: z.any().refine((f) => f?.length > 0, "Back ID is required"),
  CriminalRecordUrl: z
    .any()
    .refine((f) => f?.length > 0, "Criminal Record is required"),
});

const guideOnlySchema = z.object({
  YearsExperience: z.coerce.string().min(1, "Experience is required"),
  LicensePdfUrl: z.any().refine((f) => f?.length > 0, "License is required"),
});

// Schema for every role
const touristSchema = basicSchema;
const companionSchema = basicSchema.merge(professionalSchema);
const tourGuideSchema = basicSchema
  .merge(professionalSchema)
  .merge(guideOnlySchema);

const schemaMap = {
  Tourist: touristSchema,
  Companion: companionSchema,
  "Tour Guide": tourGuideSchema,
};

////////////////

export default function Register() {
  const toast = useRef(null);
  const navigate = useNavigate();

  const [active, setActive] = useState("Tourist");
  const [step, setStep] = useState(1);

  const totalSteps = active === "Tourist" ? 1 : 3;
  const isLastStep = active === "Tourist" || step === totalSteps;

  const handleTabChange = (tab) => {
    reset();
    clearErrors();
    setActive(tab);
    setStep(1);
  };

  const roleConfig = {
    Tourist: { roleId: 1, endpoint: "/api/Auth/Register/Tourist" },
    Companion: { roleId: 2, endpoint: "/api/Auth/Register/Companion" },
    "Tour Guide": { roleId: 3, endpoint: "/api/Auth/Register/Guide" },
  };

  const methods = useForm({
    resolver: (...args) => zodResolver(schemaMap[active])(...args),

    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      phone: "",
      country: "",
      aboutMe: "",
      genderId: "",
      CityId: "",
      YearsExperience: "",
      language: "",
      profeciency: "",
      dailyRate: "",
      hourlyRate: "",
      birthDay: "",
      birthMonth: "",
      birthYear: "",
      Image: null,
      FrontIDUrl: null,
      BackIDUrl: null,
      CriminalRecordUrl: null,
      LicensePdfUrl: null,
    },
    mode: "onChange",
  });

  const { handleSubmit, setError, clearErrors, reset } = methods;

  const BaseUrl = import.meta.env.VITE_API_BASE_URL;

  const { mutate, isPending } = useMutation({
    mutationFn: async ({ url, formData }) => {
      const response = await axios.post(
        `${BaseUrl}${url}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      return response.data;
    },
    onSuccess: () => {
      toast.current?.show({
        severity: "success",
        summary: "Success",
        detail: "Account created successfully! Redirecting...",
        life: 2000,
      });
      setTimeout(() => navigate("/auth/login"), 2000);
    },
    onError: (error) => {
      console.error("Full Error Object:", error);

      if (
        error.code === "ERR_NETWORK" ||
        error.message.includes("Network Error")
      ) {
        toast.current?.show({
          severity: "error",
          summary: "Connection Error",
          detail:
            "Cannot connect to the server. Please check your internet connection or try again later.",
          life: 5000,
        });
      } else {
        console.error("Response Data:", error.response?.data);
        toast.current?.show({
          severity: "error",
          summary: "Registration Failed",
          detail: error.response?.data?.message || "Something went wrong!",
          life: 3000,
        });
      }
    },
  });

  const onSubmit = async (data) => {

    try {
      const checkEmailRes = await axios.get(`${BaseUrl}/api/Auth/EmailExists`, {
        params: { email: data.email },
      });
      if (checkEmailRes.data === true) {
        setError("email", {
          type: "manual",
          message: "This email is already registered.",
        });
        return;
      }
      clearErrors("email");
    } catch (err) {
      console.error("Check Email API Failed", err);
      return;
    }

    const config = roleConfig[active];
    const formData = new FormData();

    // basic data for all
    formData.append("fullName", data.fullName);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("phone", data.phone);
    formData.append("country", data.country || "Egypt");
    formData.append("aboutMe", data.aboutMe || "");
    formData.append("roleId", config.roleId);
    formData.append("statusId", 1);
    formData.append("genderId", data.genderId || "1");

    if (data.birthDay && data.birthMonth && data.birthYear) {
      const day = String(data.birthDay).padStart(2, "0");
      const month = String(data.birthMonth).padStart(2, "0");
      const year = String(data.birthYear);
      formData.append("DateOfBirth", `${year}-${month}-${day}`);
    }

    if (data.Image?.[0]) formData.append("Image", data.Image[0]);

    // if is companion & tour guide
    if (active !== "Tourist") {
      formData.append("CityID", data.CityId || "1");
      formData.append("DailyRate", data.dailyRate || "0");
      formData.append("HourlyRate", data.hourlyRate || "0");
      formData.append("VerificationStatusId", 2);
      formData.append("ProficiencyLevel", data.profeciency || "Beginner");
      formData.append("LanguageId", data.language || "1");

      if (data.FrontIDUrl && data.FrontIDUrl.length > 0) {
        formData.append("FrontIDUrl", data.FrontIDUrl[0]);
      } else {
        console.warn("FrontIDUrl is missing or empty!");
      }

      if (data.BackIDUrl && data.BackIDUrl.length > 0) {
        formData.append("BackIDUrl", data.BackIDUrl[0]);
        console.log("Appended BackIDUrl");
      } else {
        console.warn("BackIDUrl is missing or empty!");
      }

      if (data.CriminalRecordUrl && data.CriminalRecordUrl.length > 0) {
        formData.append("CriminalRecordUrl", data.CriminalRecordUrl[0]);
      } else {
        console.warn("CriminalRecordUrl is missing or empty!");
      }
    }

    // if is tour guide
    if (active === "Tour Guide") {
      formData.append("YearsExperience", data.YearsExperience || "0");
      if (data.LicensePdfUrl?.[0]) {
        formData.append("LicensePdfUrl", data.LicensePdfUrl[0]);
      }
    }

    // Logging
    console.log("--- Final Form Data Entries ---");
    for (let [key, value] of formData.entries()) {
      console.log(
        `${key}:`,
        value instanceof File ? `File: ${value.name}` : value,
      );
    }

    mutate({ url: config.endpoint, formData });
  };

  return (
    <>
      <Toast ref={toast} />
      <section className="min-h-screen w-full flex items-center justify-center bg-gray-50 p-4">
        <div
          className="w-full max-w-7xl md:bg-white md:rounded-3xl md:shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2"
          style={{ height: "90vh" }}
        >
          {/* Left Side  */}
          <div
            className="hidden lg:block relative bg-cover bg-center h-full"
            style={{ backgroundImage: `url(${registerImg})` }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,51,102,1)_0%,rgba(0,51,102,0.6)_40%,rgba(0,51,102,0)_60%)] flex flex-col justify-between p-12 text-white">
              <div className="flex items-center">
                <img src={assets.logo1} className="w-10" alt="logo" />
                <span className="ps-3 text-[24px] font-bold">Masr Mate</span>
              </div>
              <div className="mb-40 flex flex-col gap-10">
                <div>
                  <h2 className="text-4xl font-black mb-4 leading-tight">
                    Join Our Community
                  </h2>
                  <p className="text-lg font-light text-[#FFFFFFE5] max-w-md">
                    Discover the mysteries of the Nile with local experts or
                    become one. Start your journey today.
                  </p>
                </div>
              </div>
              <p className="font-normal text-[14px] text-[#FFFFFFB2]">
                © 2024 Egypt Companion. All rights reserved.
              </p>
            </div>
          </div>

          {/* Right Side - scrollable */}
          <div className="flex flex-col h-full overflow-hidden">
            {/* Back Link */}
            <div className="px-6 sm:px-12 lg:px-16 pt-8 pb-4 shrink-0">
              <Link
                to="/"
                className="flex items-center text-[#64748B] hover:text-[#003366] transition-colors w-fit"
              >
                <ArrowLeftIcon size={14} />
                <span className="ms-2 text-sm font-medium">
                  back to website
                </span>
              </Link>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 sm:px-12 lg:px-16 pb-8">
              <div className="max-w-md mx-auto w-full">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-[#003366] mb-2">
                    Create Account
                  </h2>
                  <p className="text-[#64748B] text-sm">
                    Select your role and fill in your details
                  </p>
                </div>

                <FormProvider {...methods}>
                  {/* formNoValidate */}
                  <form
                    onSubmit={handleSubmit((data) => {
                      console.log("Validation Passed! Calling onSubmit...");
                      onSubmit(data);
                    })}
                    className="space-y-6"
                    noValidate
                  >
                    {/* Role Tabs */}
                    <div className="flex p-1 bg-gray-100 rounded-full">
                      {["Tourist", "Companion", "Tour Guide"].map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => handleTabChange(opt)}
                          className={`flex-1 py-2.5 rounded-full cursor-pointer text-sm font-bold transition-all duration-200 ${
                            active === opt
                              ? "bg-white text-[#003366] shadow-sm"
                              : "text-gray-500 hover:text-gray-700"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {/* Form Fields */}
                    <div>
                      {active === "Tourist" && <Tourist />}
                      {active === "Companion" && (
                        <CompanionMultiStep step={step} setStep={setStep} />
                      )}
                      {active === "Tour Guide" && (
                        <TourGuideMultiStep step={step} setStep={setStep} />
                      )}
                    </div>

                    {/* Submit Button */}
                    {isLastStep && (
                      <Button
                        type="submit"
                        disabled={isPending}
                        isLoading={isPending}
                        className="w-full rounded-full disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {isPending ? "Creating Account" : "Create Account"}
                      </Button>
                    )}
                  </form>
                </FormProvider>

                <div className="text-center mt-6 pb-4">
                  <span className="text-[14px] text-[#475569]">
                    Already Have an Account?{" "}
                    <Link
                      to="/auth/login"
                      className="font-bold text-[#003366] hover:underline"
                    >
                      Sign In
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
