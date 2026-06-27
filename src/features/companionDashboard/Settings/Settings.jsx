import React, { useState, useEffect } from "react";
import { z } from "zod";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { Plus, IdCardLanyard, Languages, Wallet } from "lucide-react";
import Button from "../../../shared/components/ui/Button.jsx";
import { useMutate, useFetch } from "../../../../src/hooks/useCustomQuery.js";
import { useAuthStore } from "../../../shared/store/authStore.js";
import { assets } from "../../../../src/assets/assets.js";
import { useQueryClient } from "@tanstack/react-query";

 // --- Zod Schema ---
  const getSchema = (userRole) =>
    z.object({
      fullName: z
        .string()
        .min(3, "Name min 3 chars")
        .max(20, "Name max 20 chars"),
      email: z.string().email("Invalid email address"),
      phone: z.string().min(1, "Phone is required"),
      aboutMe: z.string().min(1, "Short bio is required"),
      hourlyRate: z.coerce
        .number({ invalid_type_error: "Must be a number" })
        .max(1000, "Max 1000")
        .optional(),
      dailyRate: z.coerce.number().min(0).max(1000, "Max 1000").optional(),
      languageName: z.string().min(1, "Language is required"),
      proficiencyLevel: z.string().min(1, "Proficiency is required"),
      yearsExperience:
        userRole !== "Companion"
          ? z.coerce.number().min(1, "Min 1 year").max(50, "Max 50 years")
          : z.coerce.number().optional(),
    });

export default function Settings({ visible, onHide }) {
  const queryClient = useQueryClient();
  const { user, role } = useAuthStore(); 
  const userId = user?.userId;
  const userRole = role;

  const { mutate, isPending } = useMutate();

  console.log(user);

 

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    aboutMe: "",
    hourlyRate: "",
    dailyRate: "",
    languageName: "",
    proficiencyLevel: "",
    yearsExperience: "",
  });

  const [errors, setErrors] = useState({});
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);

  // Options
  const proficiencyOptions = [
    { label: "Beginner", value: "beginner" },
    { label: "Native", value: "native" },
    { label: "Fluent", value: "fluent" },
    { label: "Advanced", value: "advanced" },
    { label: "Intermediate", value: "intermediate" },
  ];

  const langOptions = [
    { label: "English", value: "English" },
    { label: "German", value: "German" },
    { label: "Japanese", value: "Japanese" },
    { label: "French", value: "French" },
    { label: "Italian", value: "Italian" },
    { label: "Spanish", value: "Spanish" },
  ];

  // Fetch Data
  const endpoint =
    userRole?.toLowerCase() === "companion"
      ? "/api/Profile/GetProfileCompanion"
      : "/api/Profile/GetProfileTour-Guide";

  const queryKey =
    userRole?.toLowerCase() === "companion"
      ? ["profileCompanion"]
      : ["profileTourGuide"];

  const { data: userData, isLoading: isFetching } = useFetch(
    queryKey,
    endpoint,
  );

  useEffect(() => {
    if (userData) {
      setForm({
        fullName: userData.fullName || "",
        email: userData.email || "",
        phone: userData.phone || "",
        aboutMe: userData.aboutMe || "",
        yearsExperience: userData.yearsExperience || "",
        hourlyRate: userData.hourlyRate || "",
        dailyRate: userData.dailyRate || "",
        proficiencyLevel: userData.languages?.[0]?.proficiencyLevel || "",
        languageName: userData.languages?.[0]?.languageName || "",
      });
      if (userData.imageUrl) setAvatarPreview(userData.imageUrl);
    }
  }, [userData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validate with Zod
   const result = getSchema(userRole).safeParse(form);

    if (!result.success) {
      console.log("Validation Failed", result.error); 

      const newErrors = {};
      const zodErrors = result.error.issues || result.error.errors || [];

      zodErrors.forEach((err) => {
        const fieldName = err.path[0];
        if (fieldName) {
          newErrors[fieldName] = err.message;
        }
      });

      setErrors(newErrors);
      return;
    }

    setErrors({});

    // 3. Prepare FormData
    const formData = new FormData();
    formData.append("fullName", form.fullName);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    formData.append("aboutMe", form.aboutMe);

    if (userRole !== "Companion") {
      formData.append("yearsExperience", form.yearsExperience);
    }

    formData.append("hourlyRate", Number(form.hourlyRate) || 0);
    formData.append("dailyRate", Number(form.dailyRate) || 0);
    formData.append("languages[0][languageName]", form.languageName);
    formData.append("languages[0][proficiencyLevel]", form.proficiencyLevel);

    if (selectedFile) {
      formData.append("imageUrl", selectedFile);
    } else if (userData?.imageUrl) {
      formData.append("imageUrl", userData.imageUrl);
    }

    // 4. Send Request
    mutate(
      {
        method: "put",
        url: `/api/Profile/UpdateProfileGuide/${userId}`,
        data: formData,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["profile"]});
          onHide();
        },
      },
    );
  };

  // Styles
  const inputClass =
    "w-full appearance-none bg-white border border-gray-200 rounded-full px-5 py-3 text-sm text-[#003366] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all";
  const labelClass =
    "text-[10px] ml-3 font-bold text-[#94A3B8] uppercase block mb-1";
  const errorClass = "text-[10px] text-red-500 mt-1 ml-3 font-bold";
  const sectionClass =
    "bg-white rounded-2xl p-6 mb-6 border border-gray-100 shadow-sm";

  return (
    <Dialog
      header={
        <div className="flex items-center gap-3 pb-2 border-b border-gray-100 w-full">
          <div className="relative">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="User"
                className="w-12 h-12 rounded-full object-cover border-2 border-[#003366]"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-lg">
                {form.fullName?.charAt(0) || "U"}
              </div>
            )}
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg leading-tight">
              Edit Profile
            </h3>
            <p className="text-xs text-gray-500">{form.email}</p>
          </div>
        </div>
      }
      visible={visible}
      onHide={onHide}
      style={{ width: "650px" }}
      className="edit-user-modal"
      breakpoints={{ "768px": "95vw" }}
      draggable={false}
      contentClassName="p-0"
    >
      <form onSubmit={handleSubmit} className="flex flex-col">
        {/* Scrollable Content Area */}
        <div className="overflow-y-auto p-4 space-y-6 custom-scrollbar max-h-[90vh]">
          {/* 1. Basic Information */}
          <div>
            <p className="text-sm font-bold text-[#003366] mb-4 border-b pb-2">
              Basic Information
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className={labelClass}>Full Name</label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.fullName ? "border-red-500" : ""}`}
                  placeholder="Full name"
                />
                {errors.fullName && (
                  <span className={errorClass}>{errors.fullName}</span>
                )}
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  className={`${inputClass} ${errors.email ? "border-red-500" : ""}`}
                  placeholder="Email"
                />
                {errors.email && (
                  <span className={errorClass}>{errors.email}</span>
                )}
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.phone ? "border-red-500" : ""}`}
                  placeholder="Phone"
                />
                {errors.phone && (
                  <span className={errorClass}>{errors.phone}</span>
                )}
              </div>
            </div>

            <div className="flex flex-col mt-4">
              <label className={labelClass}>About Me</label>
              <textarea
                name="aboutMe"
                value={form.aboutMe}
                onChange={handleChange}
                rows={2}
                className={`w-full h-full appearance-none bg-[#F8FAFC] border border-gray-200 px-5 py-3 text-sm text-[#003366] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all rounded-xl ${errors.aboutMe ? "border-red-500" : ""}`}
                placeholder="Short bio..."
              />
              {errors.aboutMe && (
                <span className={errorClass}>{errors.aboutMe}</span>
              )}
            </div>
          </div>

          {/* 2. Languages & Proficiency */}
          <div>
            <p className="text-sm font-bold text-[#003366] mb-4 border-b pb-2">
              Languages
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className={labelClass}>Language</label>
                <Dropdown
                  value={form.languageName}
                  options={langOptions}
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Select Language"
                  onChange={(e) =>
                    handleChange({
                      target: { name: "languageName", value: e.value },
                    })
                  }
                  className={`w-full custom-prime-dropdown ${errors.languageName ? "p-invalid" : ""}`}
                />
                {errors.languageName && (
                  <span className={errorClass}>{errors.languageName}</span>
                )}
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Proficiency Level</label>
                <Dropdown
                  value={form.proficiencyLevel}
                  options={proficiencyOptions}
                  optionLabel="label"
                  optionValue="value"
                  placeholder="Select Level"
                  onChange={(e) =>
                    handleChange({
                      target: { name: "proficiencyLevel", value: e.value },
                    })
                  }
                  className={`w-full custom-prime-dropdown ${errors.proficiencyLevel ? "p-invalid" : ""}`}
                />
                {errors.proficiencyLevel && (
                  <span className={errorClass}>{errors.proficiencyLevel}</span>
                )}
              </div>
            </div>
          </div>

          {/* 3. Professional Details (Conditional) */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <p className="text-sm font-bold text-[#003366] mb-4">
              Services & Experience
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {userRole !== "Companion" && (
                <div className="flex flex-col">
                  <label className={labelClass}>Years Experience</label>
                  <input
                    name="yearsExperience"
                    value={form.yearsExperience}
                    onChange={handleChange}
                    type="number"
                    className={`${inputClass} ${errors.yearsExperience ? "border-red-500" : ""}`}
                  />
                  {errors.yearsExperience && (
                    <span className={errorClass}>{errors.yearsExperience}</span>
                  )}
                </div>
              )}
              <div className="flex flex-col">
                <label className={labelClass}>Hourly Rate ($)</label>
                <input
                  name="hourlyRate"
                  value={form.hourlyRate}
                  onChange={handleChange}
                  type="number"
                  className={`${inputClass} ${errors.hourlyRate ? "border-red-500" : ""}`}
                />
                {errors.hourlyRate && (
                  <span className={errorClass}>{errors.hourlyRate}</span>
                )}
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Daily Rate ($)</label>
                <input
                  name="dailyRate"
                  value={form.dailyRate}
                  onChange={handleChange}
                  type="number"
                  className={`${inputClass} ${errors.dailyRate ? "border-red-500" : ""}`}
                />
                {errors.dailyRate && (
                  <span className={errorClass}>{errors.dailyRate}</span>
                )}
              </div>
            </div>

            {/* Image Upload Section inside Professional Details or separate */}
            <div className="flex flex-col mt-2">
              <label className={labelClass}>Profile Image</label>
              <input
                type="file"
                accept="image/*"
                className="text-sm file:cursor-pointer file:h-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#003366] file:text-white hover:file:bg-[#002244]"
                onChange={handleImageUpload}
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl">
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full px-6"
            onClick={onHide}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isPending}
            variant="primary"
            size="sm"
            className="rounded-full px-6 bg-[#003366] hover:bg-[#002244]"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
