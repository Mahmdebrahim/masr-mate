import React from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Dropdown } from "primereact/dropdown";

export default function TourGuideThree() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const cityOptions = [
    { label: "Cairo", value: 1 },
    { label: "Alexandria", value: 2 },
    { label: "Luxor", value: 3 },
    { label: "Aswan", value: 4 },
    { label: "Hurghada", value: 5 },
    { label: "Sharm El Sheikh", value: 6 },
    { label: "Giza", value: 7 },
    { label: "Dahab", value: 8 },
    { label: "Marsa Alam", value: 9 },
    { label: "Taba", value: 10 },
  ];

  const languageOptions = [
    { label: "English", value: 1 },
    { label: "German", value: 2 },
    { label: "French", value: 3 },
    { label: "Japanese", value: 4 },
    { label: "Spanish", value: 5 },
    { label: "Italian", value: 6 },
  ];

  const proficiencyOptions = [
    { label: "Beginner", value: "beginner" },
    { label: "Intermediate", value: "intermediate" },
    { label: "Advanced", value: "advanced" },
    { label: "Fluent", value: "fluent" },
    { label: "Native", value: "native" },
  ];

  const inputClass =
    "w-full px-5 py-3 text-[#003366] bg-[#F8FAFC] rounded-full border border-[#E2E8F0] focus:outline-none focus:border-[#003366] placeholder:text-[#94A3B8] transition-all";

  return (
    <div className="space-y-5">
      {/* === Rates Section === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ">
            Hourly Rate
          </label>
          <input
            type="number"
            {...register("hourlyRate", { required: "Hourly Rate is required" })}
            placeholder="Your Hourly Rate"
            className={`${inputClass} ${errors.hourlyRate ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.hourlyRate && (
            <p className="text-red-500 text-xs mt-1 ml-3">
              {errors.hourlyRate.message}
            </p>
          )}
        </div>
        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
            Daily Rate
          </label>
          <input
            type="number"
            {...register("dailyRate", { required: "Daily Rate is required" })}
            placeholder="Your Daily Rate"
            className={`${inputClass} ${errors.dailyRate ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.dailyRate && (
            <p className="text-red-500 text-xs mt-1 ml-3">
              {errors.dailyRate.message}
            </p>
          )}
        </div>
      </div>

      {/* === Years of Experience === */}
      <div className="flex flex-col">
        <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
          Years Experience
        </label>
        <input
          type="number"
          {...register("YearsExperience", {
            required: "Years Experience is required",
          })}
          placeholder="Your Years Experience"
          className={`${inputClass} ${errors.YearsExperience ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
        />
        {errors.YearsExperience && (
          <p className="text-red-500 text-xs mt-1 ml-3">
            {errors.YearsExperience.message}
          </p>
        )}
      </div>

      {/* === City Dropdown === */}
      <div className="flex flex-col">
        <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
          City
        </label>
        <Controller
          name="CityId"
          control={control}
          rules={{ required: "City is required" }}
          render={({ field }) => (
            <Dropdown
              {...field}
              options={cityOptions}
              optionLabel="label"
              optionValue="value"
              placeholder="Select City"
              className={`w-full custom-prime-dropdown ${errors.CityId ? "border-red-500" : ""}`}
              panelClassName="rounded-xl border border-[#E2E8F0] shadow-lg mt-1"
            />
          )}
        />
        {errors.CityId && (
          <p className="text-red-500 text-xs mt-1 ml-3">
            {errors.CityId.message}
          </p>
        )}
      </div>

      {/* === Language Dropdown === */}
      <div className="flex flex-col">
        <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
          Language
        </label>
        <Controller
          name="language"
          control={control}
          rules={{ required: "Language is required" }}
          render={({ field }) => (
            <Dropdown
              {...field}
              options={languageOptions}
              optionLabel="label"
              optionValue="value"
              placeholder="Select Language"
              className={`w-full custom-prime-dropdown ${errors.language ? "border-red-500" : ""}`}
              panelClassName="rounded-xl border border-[#E2E8F0] shadow-lg mt-1"
            />
          )}
        />
        {errors.language && (
          <p className="text-red-500 text-xs mt-1 ml-3">
            {errors.language.message}
          </p>
        )}
      </div>

      {/* === Proficiency Level Dropdown === */}
      <div className="flex flex-col">
        <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
          Proficiency Level
        </label>
        <Controller
          name="profeciency"
          control={control}
          rules={{ required: "Proficiency Level is required" }}
          render={({ field }) => (
            <Dropdown
              {...field}
              options={proficiencyOptions}
              optionLabel="label"
              optionValue="value"
              placeholder="Select Proficiency"
              className={`w-full custom-prime-dropdown ${errors.profeciency ? "border-red-500" : ""}`}
              panelClassName="rounded-xl border border-[#E2E8F0] shadow-lg mt-1"
            />
          )}
        />
        {errors.profeciency && (
          <p className="text-red-500 text-xs mt-1 ml-3">
            {errors.profeciency.message}
          </p>
        )}
      </div>
    </div>
  );
}
