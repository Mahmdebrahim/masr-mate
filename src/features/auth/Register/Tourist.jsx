import { useFormContext } from "react-hook-form";
import { Eye, EyeOff, UploadCloud } from "lucide-react";
import React, { useState } from "react";
import { Dropdown } from "primereact/dropdown";
import { Controller } from "react-hook-form";

export default function Tourist() {
  const [showPassword, setShowPassword] = useState(false);
  const [preview, setPreview] = useState(null);

  const {
    register,
    formState: { errors },
    setValue,
    control,
  } = useFormContext();

  const genderOptions = [
    { label: "Male", value: "1" },
    { label: "Female", value: "2" },
  ];

  const days = Array.from({ length: 31 }, (_, i) => ({
    label: String(i + 1),
    value: i + 1,
  }));

  const months = [
    { label: "Jan", value: 1 },
    { label: "Feb", value: 2 },
    { label: "Mar", value: 3 },
    { label: "Apr", value: 4 },
    { label: "May", value: 5 },
    { label: "Jun", value: 6 },
    { label: "Jul", value: 7 },
    { label: "Aug", value: 8 },
    { label: "Sep", value: 9 },
    { label: "Oct", value: 10 },
    { label: "Nov", value: 11 },
    { label: "Dec", value: 12 },
  ];

  const years = Array.from({ length: 100 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { label: String(year), value: year };
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setValue("Image", e.target.files);
    }
  };

  const inputClass =
    "w-full px-5 py-3 text-[#003366] bg-[#F8FAFC] border border-[#E2E8F0] focus:outline-none focus:border-[#003366] placeholder:text-[#94A3B8] transition-all !rounded-full";

  const errorTextClass = "text-red-500 text-xs mt-1 ml-3";

  return (
    <div className="space-y-6 p-1">
      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
            Full Name
          </label>
          <input
            type="text"
            {...register("fullName")}
            placeholder="Full Name"
            className={`${inputClass} ${errors.fullName ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.fullName && (
            <p className={errorTextClass}>{errors.fullName.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3 ">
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
      </div>

      {/* Password & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col relative">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3 ">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="••••••••"
              className={`${inputClass} ${errors.password ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute cursor-pointer hover:text-[#003366] right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <p className={errorTextClass}>{errors.password.message}</p>
          )}
        </div>
        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
            Phone Number
          </label>
          <input
            type="tel"
            {...register("phone")}
            placeholder="+20 123 456 789"
            className={`${inputClass} ${errors.phone ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.phone && (
            <p className={errorTextClass}>{errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Country & Gender */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
            Country
          </label>
          <input
            type="text"
            {...register("country")}
            placeholder="Country"
            className={`${inputClass} ${errors.country ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
          />
          {errors.country && (
            <p className={errorTextClass}>{errors.country.message}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
            Gender
          </label>
          <Controller
            name="genderId"
            control={control}
            render={({ field }) => (
              <Dropdown
                {...field}
                options={genderOptions}
                optionLabel="label"
                optionValue="value"
                placeholder="Select Gender"
                className={`w-full custom-prime-dropdown ${errors.genderId ? "border-red-500" : ""}`}
                panelClassName="rounded-xl"
              />
            )}
          />
          {errors.genderId && (
            <p className={errorTextClass}>{errors.genderId.message}</p>
          )}
        </div>
      </div>

      {/* Date of Birth */}
      <div className="flex flex-col">
        <label className="text-[14px] font-medium text-[#334155] mb-1 ml-3">
          Date of Birth
        </label>
        <div className="flex gap-2">
          {/* Day Dropdown */}
          <div className="flex-1">
            <Controller
              name="birthDay"
              control={control}
              render={({ field }) => (
                <Dropdown
                  {...field}
                  options={days}
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Day"
                  className={`w-full custom-prime-dropdown ${errors.birthDay ? "border-red-500" : ""}`}
                  panelClassName="rounded-xl"
                />
              )}
            />
          </div>

          {/* Month Dropdown */}
          <div className="flex-1">
            <Controller
              name="birthMonth"
              control={control}
              render={({ field }) => (
                <Dropdown
                  {...field}
                  options={months}
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Month"
                  className={`w-full custom-prime-dropdown ${errors.birthMonth ? "border-red-500" : ""}`}
                  panelClassName="rounded-xl"
                />
              )}
            />
          </div>

          {/* Year Dropdown */}
          <div className="flex-1">
            <Controller
              name="birthYear"
              control={control}
              render={({ field }) => (
                <Dropdown
                  {...field}
                  options={years}
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Year"
                  className={`w-full custom-prime-dropdown ${errors.birthYear ? "border-red-500" : ""}`}
                  panelClassName="rounded-xl"
                />
              )}
            />
          </div>
        </div>
        {(errors.birthDay || errors.birthMonth || errors.birthYear) && (
          <p className={errorTextClass}>Please select a valid date</p>
        )}
      </div>

      {/* Image & About Me */}
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        <div className="flex flex-col items-center lg:items-start shrink-0">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Profile Image
          </label>
          <label className="group relative flex flex-col items-center justify-center w-32 h-32 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-[#003366] transition-all overflow-hidden bg-white">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center p-2 text-gray-400 group-hover:text-[#003366]">
                <UploadCloud size={24} />
                <span className="text-[10px]">Upload</span>
              </div>
            )}
            <input
              type="file"
              onChange={handleImageChange}
              className="hidden"
              accept="image/*"
            />
          </label>
        </div>
        <div className="grow">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            About Me
          </label>
          <textarea
            {...register("aboutMe")}
            placeholder="Tell us about yourself..."
            className={`w-full h-32 px-4 py-3 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] outline-none resize-none transition-all focus:border-[#003366] ${errors.aboutMe ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
          ></textarea>
          {errors.aboutMe && (
            <p className={errorTextClass}>{errors.aboutMe.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
