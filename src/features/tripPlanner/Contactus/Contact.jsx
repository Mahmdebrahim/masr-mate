import React, { useRef } from "react";
import { Toast } from "primereact/toast";
import { useMutate } from "../../../hooks/useCustomQuery";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Button from "../../../shared/components/ui/Button";


import {
  MapPin,
  Phone,
  Mail,
  Send,
  Globe,
  Share2,
  Camera,
  ArrowRight,
} from "lucide-react";
import { assets } from "../../../assets/assets";

// Schema Zod
const contactSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

function Contact() {
  const toast = useRef(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
  });

  const mutation = useMutate({
    onSuccess: () => {
      toast.current?.show({
        severity: "success",
        summary: "Success",
        detail:
          "Your message has been sent successfully! We will contact you soon.",
        life: 5000,
      });
      reset();
    },
    onError: (error) => {
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
        life: 5000,
      });
    },
  });

  const onSubmit = (data) => {
    mutation.mutate({
      method: "post",
      url: "/api/Support/ContactUs",
      data: data,
    });
  };

  const inputClass =
    "w-full bg-[#F8FAFC] text-[#003366] px-5 py-3.5 rounded-full border border-[#E2E8F0] focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all placeholder:text-[#94A3B8]";
  const labelClass = "text-sm font-semibold text-[#334155] mb-2 ml-3 block";
  const errorClass = "text-red-500 text-xs mt-1 ml-3";

  return (
    <div className="min-h-screen">
      <Toast ref={toast} />

      {/* Hero Section */}
      <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${assets.contact})` }}
        >
          <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/55 to-white via-60%"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center px-4 mt-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-white">
            Get in <span className="text-[#FBB03B]">Touch</span>
          </h1>
          <p className="text-gray-100 text-base md:text-lg max-w-2xl leading-relaxed drop-shadow-md">
            Begin your extraordinary journey with our bespoke travel designers.
            <br />
            Every detail of your Egyptian voyage curated to perfection.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto relative z-20 -mt-32 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="w-full flex flex-col lg:flex-row gap-8 justify-between items-start">
          {/* Left Side: Form Card */}
          <div className="w-full lg:w-2/3 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12 mt-10 md:mt-0">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#003366]">
                Send us a Message
              </h2>
              <div className="w-16 h-0.5 bg-[#FBB03B] mt-3 rounded-full"></div>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-6"
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className={labelClass}>Full Name</label>
                  <input
                    type="text"
                    {...register("fullName")}
                    placeholder="E.g. Muhammed Ibrahim"
                    className={`${inputClass} ${errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {errors.fullName && (
                    <p className={errorClass}>{errors.fullName.message}</p>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className={labelClass}>Email Address</label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="name@example.com"
                    className={`${inputClass} ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className={errorClass}>{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col">
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  {...register("phone")}
                  placeholder="+20 123 456 7890"
                  className={`${inputClass} ${errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                />
                {errors.phone && (
                  <p className={errorClass}>{errors.phone.message}</p>
                )}
              </div>

              <div className="flex flex-col">
                <label className={labelClass}>Your Message</label>
                <textarea
                  {...register("message")}
                  rows="5"
                  placeholder="Tell us about your dream trip..."
                  className={`w-full bg-[#F8FAFC] text-[#003366] px-5 py-3.5 rounded-xl border border-[#E2E8F0] focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all placeholder:text-[#94A3B8] resize-none ${errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                ></textarea>
                {errors.message && (
                  <p className={errorClass}>{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                icon={Send}
                isLoading={mutation.isPending}
                disabled={isSubmitting || mutation.isPending}
                className={`mt-4 w-full md:w-auto bg-[#003366] hover:bg-[#002244] transition-all text-white font-bold py-4 px-10 rounded-full flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20 disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {isSubmitting || mutation.isPending ? (
                  <>Sending</>
                ) : (
                  <>Initiate Inquiry</>
                )}
              </Button>
            </form>
          </div>

          {/* Right Side: Contact Info Cards */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6 mt-8 lg:mt-0">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-[#003366] mb-4">
                Let's Talk
              </h2>
              <p className="text-[#64748B] leading-relaxed text-sm">
                Questions, comments, or suggestions? Simply fill in the form and
                we'll be in touch shortly. Our team is available 24/7 to assist
                you.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 transition-shadow">
                <div className="bg-[#003366]/10 p-3 rounded-full shrink-0">
                  <MapPin className="w-6 h-6 text-[#003366]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F172A] mb-1">Visit Us</h3>
                  <p className="text-[#64748B] text-sm leading-relaxed">
                    1055 Arthur Ave, Elk Grove
                    <br />
                    New Palmas, SC 29000
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 transition-shadow">
                <div className="bg-[#003366]/10 p-3 rounded-full shrink-0">
                  <Phone className="w-6 h-6 text-[#003366]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F172A] mb-1">Call Us</h3>
                  <p className="text-[#64748B] text-sm font-medium">
                    +1 234 678 9108
                  </p>
                  <p className="text-[#94A3B8] text-xs mt-1">
                    Mon - Sat, 9:00 - 18:00
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 transition-shadow">
                <div className="bg-[#003366]/10 p-3 rounded-full shrink-0">
                  <Mail className="w-6 h-6 text-[#003366]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0F172A] mb-1">Email Us</h3>
                  <p className="text-[#64748B] text-sm font-medium">
                    contact@masrmate.com
                  </p>
                  <p className="text-[#94A3B8] text-xs mt-1">
                    Response within 24 hours
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-gray-100">
              <p className="text-xs font-bold text-[#003366] uppercase tracking-wider mb-4">
                Follow Our Journey
              </p>
              <div className="flex gap-3">
                <button className="bg-white p-3 rounded-full shadow-sm hover:bg-[#003366] hover:text-white transition-colors text-[#003366]">
                  <Globe size={18} />
                </button>
                <button className="bg-white p-3 rounded-full shadow-sm hover:bg-[#003366] hover:text-white transition-colors text-[#003366]">
                  <Share2 size={18} />
                </button>
                <button className="bg-white p-3 rounded-full shadow-sm hover:bg-[#003366] hover:text-white transition-colors text-[#003366]">
                  <Camera size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full bg-[#F8FAFC]  py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-2">
              Experience Egypt Like No Other
            </h2>
            <p className="text-[#003366] text-sm md:text-base">
              Download our exclusive 2024 Elite Guide for the modern voyager.
            </p>
          </div>
          <Button
            variant="outline"
            size="md"
            icon={ArrowRight}
            className="rounded-full uppercase shadow-lg"
          >
            Download Guide
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
