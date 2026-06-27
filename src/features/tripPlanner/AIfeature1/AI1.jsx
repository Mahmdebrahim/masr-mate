import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { assets } from "../../../assets/assets";
import Button from "../../../shared/components/ui/Button";
import {
  Calendar,
  User,
  DollarSign,
  ArrowRight,
  Sparkles,
  Lightbulb,
  ShieldCheck,
  Route,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";


function AI1() {
  const navigate = useNavigate();
  const carouselRef = useRef(null);

  // States
  const [selectDestination, setSelectDestination] = useState("cairo");
  const [duration, setDuration] = useState("");
  const [travelers, setTravelers] = useState("");
  const [budget, setBudget] = useState("");
  const [interests, setInterests] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const BaseUrl = import.meta.env.VITE_API_BASE_URL_AI;
  const mutation = useMutation({
    mutationFn: async (requestBody) => {
      const response = await fetch(
        `${BaseUrl}/api/AITrip/ai/generate-trip`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `Server Error: ${response.status}`,
        );
      }

      return response.json();
    },
    onSuccess: (resultData) => {
      localStorage.setItem("generatedTrip", JSON.stringify(resultData));
      navigate("/trip-planner/review", { state: { tripResult: resultData } });
     
    },
    onError: (error) => {
      console.error("API Error:", error);
      setErrorMessage(
        error.message ||
          "Something went wrong while generating your trip. Please try again.",
      );
    },
  });

  const destinations = [
    {
      id: "cairo",
      name: "Cairo",
      image: assets.cairo,
      mapLocation: "https://maps.app.goo.gl/PATXhEG2i2ccJY519?g_st=ac",
      description:
        "Explore the historic capital, ancient pyramids, and vibrant local markets.",
    },
    {
      id: "alex",
      name: "Alexandria",
      image: assets.alex,
      mapLocation: "https://maps.app.goo.gl/8DBhpCWV4XmHFzP26?g_st=ac",
      description:
        "Enjoy the beautiful Mediterranean breeze, historic libraries, and coastal citadels.",
    },
    {
      id: "luxor",
      name: "Luxor",
      image: assets.luxor,
      mapLocation: "https://maps.app.goo.gl/eeDUu44DoDLyaqd98?g_st=ac",
      description:
        "Walk through the world's greatest open-air museum and majestic temples.",
    },
    {
      id: "aswan",
      name: "Aswan",
      image: assets.aswan,
      mapLocation: "https://maps.app.goo.gl/t5SZvq2DsHLScpWZ9",
      description:
        "Experience the peaceful Nile views, Nubian culture, and Philae temple.",
    },
    {
      id: "hurghada",
      name: "Hurghada",
      image: assets.hurghada,
      mapLocation: "https://maps.app.goo.gl/ezaXBMKs4v7noLsx7?g_st=ac",
      description:
        "Dive into crystal clear waters and discover amazing Red Sea coral reefs.",
    },
    {
      id: "sharm eh sheikh",
      name: "Sharm El Sheikh",
      image: assets.sharm,
      mapLocation: "https://maps.app.goo.gl/ajb9yyGGB2aXVaJi6?g_st=ac",
      description:
        "Relax at luxury resorts, desert safaris, and world-class diving spots.",
    },
    {
      id: "giza",
      name: "Giza",
      image: assets.giza,
      mapLocation: "https://maps.app.goo.gl/dLetGoJZKbPKyZhB6?g_st=ac",
      description:
        "Stand in awe before the Great Pyramids and the historic Sphinx.",
    },
    {
      id: "dahab",
      name: "Dahab",
      image: assets.dahab,
      mapLocation: "https://maps.app.goo.gl/3BbKVqqHefjqMa1a9?g_st=ac",
      description:
        "Unwind in the laid-back golden city, perfect for diving and mountain canyoning.",
    },
    {
      id: "marsa alam",
      name: "Marsa Alam",
      image: assets.mars,
      mapLocation: "https://maps.app.goo.gl/26Gd4oBbZh2QuLPd7",
      description:
        "A pristine paradise famous for sea turtles, dugongs, and tranquil beaches.",
    },
    {
      id: "taba",
      name: "Taba",
      image: assets.taba,
      mapLocation: "https://maps.app.goo.gl/XDtyb2QA82RDYHN78?g_st=ac",
      description:
        "Behold breathtaking views where majestic mountains meet the Gulf of Aqaba.",
    },
  ];

  const selectedCity =
    destinations.find((d) => d.id === selectDestination) || destinations[0];

  const features = [
    {
      id: 1,
      icon: <Lightbulb className="w-5 h-5 text-[#FBB03B]" />,
      title: "AI-Powered Optimization",
      description:
        "Our algorithms calculated the best travel times between attractions to maximize your experience.",
    },
    {
      id: 2,
      icon: <Route className="w-5 h-5 text-[#FBB03B]" />,
      title: "Dynamic Routes",
      description:
        "Adjust your itinerary in real-time based on local traffic and weather conditions.",
    },
    {
      id: 3,
      icon: <ShieldCheck className="w-5 h-5 text-[#FBB03B]" />,
      title: "Local Secrets",
      description:
        "Access curated gems only locals know, away from the typical tourist crowds.",
    },
  ];

  const scroll = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = 200;
      carouselRef.current.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleCitySelect = (city) => {
    setSelectDestination(city.id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    const currentCityObj =
      destinations.find((d) => d.id === selectDestination) || destinations[0];
    const preferencesArray = interests
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    const requestBody = {
      userId: 1,
      city: currentCityObj.name,
      numberOfDays: parseInt(duration),
      budget: parseFloat(budget),
      preferences: preferencesArray,
    };

    mutation.mutate(requestBody);
  };

  // Inputs
  const inputClass =
    "w-full pl-10 pr-4 py-3 bg-white border border-[#E2E8F0] rounded-full outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all text-[#003366] placeholder:text-[#94A3B8]";
  const labelClass = "block text-sm font-medium text-[#334155] mb-2 ml-1";

  return (
    <div className="min-h-screen font-sans">
      <div className="min-h-screen pt-10 px-4 sm:px-8 max-w-7xl mx-auto">
        {/* Stepper */}
        <div className="w-full flex justify-center py-12 bg-[#F8FAFC] rounded-3xl mb-8 shadow-sm border border-gray-100">
          <div className="flex items-center w-[400px] max-w-full px-4">
            <div className="relative flex flex-col items-center">
              <div className="w-15 h-15 bg-[#003366] text-white text-2xl font-bold rounded-full flex items-center justify-center shadow-md z-10">
                1
              </div>
              <span className="absolute top-[76px] text-[#003366] font-semibold text-base whitespace-nowrap">
                Plan
              </span>
            </div>
            <div className="">
              <img src={assets.arroww} className="w-70 h-35 rotate-25" />
            </div>
            <Link
              to="/trip-planner/review"
              className="relative flex flex-col items-center"
            >
              <div className="w-12 h-12 bg-[#CBD5E1] text-white text-2xl font-bold rounded-full flex items-center justify-center z-10">
                2
              </div>
              <span className="absolute top-[60px] text-[#64748B] font-medium text-base whitespace-nowrap">
                Review
              </span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch w-full mb-10">
          {/* Left Column: Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-[#F8FAFC] p-6 sm:p-10 rounded-3xl border border-gray-100 w-full lg:w-7/12 xl:w-8/12 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h1 className="text-3xl font-bold text-[#003366] mb-6">
                Plan Your Smart Trip
              </h1>

              {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-xl text-sm">
                  <strong>Error:</strong> {errorMessage}
                </div>
              )}

              {/* Carousel */}
              <div className="mb-8 relative w-full">
                <h3 className="text-lg font-bold text-[#003366] mb-4">
                  Where would you like to go?
                </h3>
                <button
                  type="button"
                  onClick={() => scroll("left")}
                  className="absolute cursor-pointer left-0 top-30 -translate-y-1/2 z-10 bg-white border border-gray-200 rounded-full p-2 shadow-md hover:bg-gray-50 text-[#003366]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div
                  ref={carouselRef}
                  className="flex gap-4 overflow-x-auto py-4 px-8 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                  {destinations.map((dest) => {
                    const isSelected = selectDestination === dest.id;
                    return (
                      <div
                        key={dest.id}
                        onClick={() => handleCitySelect(dest)}
                        className={`relative w-48 h-32 shrink-0 rounded-2xl overflow-hidden cursor-pointer border-4 transition-all duration-200 ${isSelected ? "border-[#003366] shadow-sm scale-105" : "border-transparent opacity-80 hover:opacity-100"}`}
                      >
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="w-full h-full object-fill"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                            <CheckCircle2 className="w-5 h-4.5 mb-0.5 text-[#003366]" />
                          </div>
                        )}
                        <span className="absolute bottom-3 left-3 text-white font-bold text-lg drop-shadow-md">
                          {dest.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => scroll("right")}
                  className="absolute cursor-pointer right-0 top-30 -translate-y-1/2 z-10 bg-white border border-gray-200 rounded-full p-2 shadow-md hover:bg-gray-50 text-[#003366]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Inputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div>
                  <label className={labelClass}>Duration</label>
                  <div className="relative">
                    <Calendar
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                      size={18}
                    />
                    <input
                      type="number"
                      required
                      min="1"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className={inputClass}
                      placeholder="Days"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Travelers</label>
                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                      size={18}
                    />
                    <input
                      type="number"
                      required
                      min="1"
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      className={inputClass}
                      placeholder="Adults"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Budget</label>
                  <div className="relative">
                    <DollarSign
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                      size={18}
                    />
                    <input
                      type="number"
                      required
                      min="1"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className={inputClass}
                      placeholder="Cost"
                    />
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="mb-8">
                <label className={labelClass}>Interests</label>
                <textarea
                  rows="4"
                  required
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="e.g., Historical places, Museums, Beaches, Cafes..."
                  className="w-full p-4 bg-white border border-[#E2E8F0] rounded-2xl outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all resize-none text-[#003366] placeholder:text-[#94A3B8]"
                ></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end mt-4">
              <Button
                type="submit"
                icon={ArrowRight}
                isLoading={mutation.isPending}
                disabled={mutation.isPending}
                className={` rounded-full transition-all shadow-lg shadow-blue-900/20 disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {mutation.isPending ? <>Generating</> : <>Generate Trip</>}
              </Button>
            </div>
          </form>

          {/* Right Column: Info Cards */}
          <div className="flex flex-col gap-6 w-full lg:w-5/12 xl:w-4/12 justify-between">
            {/* Why it's Smart Card */}
            <div className="bg-[#003366] text-white p-6 rounded-3xl w-full shadow-sm flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white/10 p-2.5 rounded-xl">
                  <Sparkles className="w-6 h-6 text-[#FBB03B]" />
                </div>
                <h2 className="text-xl font-bold">Why it's Smart</h2>
              </div>

              <div className="flex flex-col gap-5">
                {features.map((feature) => (
                  <div key={feature.id} className="flex gap-4 items-start">
                    <div className="mt-1 shrink-0 bg-white/5 p-1.5 rounded-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm mb-1 text-[#FFFFFF]">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-blue-200 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Destination Guide Card */}
            <div className="bg-[#F8FAFC] p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col w-full flex-1 justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#003366] p-2.5 rounded-xl shadow-md">
                    <Route className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-[#0F172A] text-lg">
                    Destination Guide
                  </h3>
                </div>

                <div className="w-full h-40 bg-slate-50 rounded-2xl mb-4 overflow-hidden relative border border-slate-100 group">
                  <img
                    src={assets.map}
                    alt="Map"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="text-white drop-shadow-md font-black text-3xl uppercase tracking-wider">
                      {selectedCity.name}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#64748B] leading-relaxed italic border-l-4 border-[#003366] pl-4 mb-2">
                  "{selectedCity.description}"
                </p>
              </div>

              <Button
                type="button"
                onClick={() => window.open(selectedCity.mapLocation, "_blank")}
                variant="secondary"
                className="w-full py-3.5 rounded-full gap-2 group mt-4"
              >
                View City Guide
                <ChevronRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AI1;
