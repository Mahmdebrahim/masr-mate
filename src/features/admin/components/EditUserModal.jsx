import React, { useEffect } from "react";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import Button from "../../../shared/components/ui/Button";
import { useForm, Controller } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../services/adminService";

// ─── Options Data ────────────────────────────────────────────────
const statusOptions = [
  { label: "Active", value: 1 },
  { label: "Inactive", value: 2 },
  { label: "Suspended", value: 3 },
  { label: "Deleted", value: 4 },
];

const roleOptions = [
  { label: "Tourist", value: 1 },
  { label: "Companion", value: 2 },
  { label: "Guide", value: 3 },
  { label: "Admin", value: 4 },
];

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
  { label: "English", value: "English" },
  { label: "German", value: "German" },
  { label: "French", value: "French" },
  { label: "Japanese", value: "Japanese" },
  { label: "Spanish", value: "Spanish" },
  { label: "Italian", value: "Italian" },
];

const proficiencyOptions = [
  { label: "Native", value: "native" },
  { label: "Beginner", value: "beginner" },
  { label: "Fluent", value: "fluent" },
  { label: "Advanced", value: "advanced" },
  { label: "Intermediate", value: "intermediate" },
];


export default function EditUserModal({ visible, onHide, user, queryKey }) {
  const queryClient = useQueryClient();

  const { control, handleSubmit, reset, register, setValue, watch } = useForm();

  const watchedRoleId = watch("roleId");

  const role =
    watchedRoleId === 1
      ? "tourist"
      : watchedRoleId === 2
        ? "companion"
        : watchedRoleId === 3
          ? "guide"
          : user?.role;

  const { mutate, isPending } = useMutation({
    mutationFn: (payload) => updateUser({ id: user.userId, payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKey] });
      onHide();
    },
  });

  // ─── Reset Form on User Change ─────────────────────────────────
  useEffect(() => {
    if (!user) return;
    console.log("Editing User:", user);

    reset({
      fullName: user.fullName || "",
      email: user.email || "",
      phone: user.phone || "",
      country: user.country || "",
      dateOfBirth: user.dateOfBirth ? user.dateOfBirth.substring(0, 10) : "",
      aboutMe: user.aboutMe || "",
      statusId: user.statusId ?? 1,
      roleId: user.roleId ?? 1,
      imageUrl: null, 

      // Companion/Guide specific
      hourlyRate: user.hourlyRate ?? 0,
      dailyRate: user.dailyRate ?? 0,

      cityId: user.cityId ?? "",

      yearsExperience: user.yearsExperience ?? 0,

      // Language handling
      languageName:
        user.languages?.[0]?.languageName || user.languageName || "",
      proficiencyLevel:
        user.languages?.[0]?.proficiencyLevel ||
        user.proficiencyLevel ||
        "native",
    });
  }, [user, reset]);

  // ─── Submit Handler 
  const onSubmit = (values) => {
    const fd = new FormData();

    // ── Common Fields ──────────────
    fd.append("FullName", values.fullName ?? "");
    fd.append("Email", values.email ?? "");
    fd.append("Phone", values.phone ?? "");
    fd.append("Country", values.country ?? "");
    fd.append("DateOfBirth", values.dateOfBirth ?? "");
    fd.append("AboutMe", values.aboutMe ?? "");
    fd.append("RoleId", values.roleId ?? user.roleId);
    fd.append("StatusId", values.statusId ?? 1);

    // ── Image Handling ──────────
    if (values.imageUrl instanceof File) {
      fd.append("ImageUrl", values.imageUrl);
    } else {
      fd.append("ImageUrl", user.imageUrl ?? "");
    }

    // ── Role Specific Fields ───────────

    // ── Companion ──
    if (role === "companion") {
      fd.append("HourlyRate", values.hourlyRate ?? 0);
      fd.append("DailyRate", values.dailyRate ?? 0);
      fd.append("CityId", values.cityId ?? 0);

      fd.append("LanguagesName", values.languageName ?? "");
      fd.append("ProficiencyLevel", values.proficiencyLevel ?? "");
    }

    // ── TourGuide ──
    if (role === "guide") {
      fd.append("HourlyRate", values.hourlyRate ?? 0);
      fd.append("DailyRate", values.dailyRate ?? 0);
      fd.append("CityId", values.cityId ?? 0); 
      fd.append("YearsExperience", values.yearsExperience ?? 0);

      fd.append("LanguagesName", values.languageName ?? "");
      fd.append("ProficiencyLevel", values.proficiencyLevel ?? "");
    }

    // Debugging: Print sent data
    console.log("--- Sending Form Data ---");
    for (let [key, value] of fd.entries()) {
      console.log(`${key}:`, value);
    }

    mutate(fd);
  };

  // ─── Styles ────────────────────────────────────────────────────
  const smallDropdownClass = "w-full custom-prime-dropdown";
  const inputClass =
    "w-full h-full appearance-none bg-[#F8FAFC] border border-gray-200 rounded-full! px-5 py-3 text-sm text-[#003366] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all";

  const labelClass = "text-xs font-semibold text-gray-500 mb-1 ml-2 block";

  return (
    <Dialog
      header={
        <div className="flex items-center gap-3 pb-2 border-b border-gray-100 w-full">
          <div className="relative">
            {user?.imageUrl && !(watch("imageUrl") instanceof File) ? (
              <img
                src={user.imageUrl}
                alt={user.fullName}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#003366]"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-bold text-lg">
                {user?.fullName?.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-lg leading-tight">
              Edit User
            </h3>
            <p className="text-xs text-gray-500">{user?.email}</p>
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
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
        {/* Scrollable Content Area */}
        <div className="overflow-y-auto p-2 space-y-5 custom-scrollbar">
          {/* 1. Basic Information */}
          <div>
            <p className="text-sm font-bold text-[#003366] mb-4 border-b pb-2">
              Basic Information
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className={labelClass}>Full Name</label>
                <input
                  {...register("fullName")}
                  className={inputClass}
                  placeholder="Full name"
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Email</label>
                <input
                  {...register("email")}
                  type="email"
                  className={inputClass}
                  placeholder="Email"
                  disabled
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Phone</label>
                <input
                  {...register("phone")}
                  className={inputClass}
                  placeholder="Phone"
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Country</label>
                <input
                  {...register("country")}
                  className={inputClass}
                  placeholder="Country"
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Date of Birth</label>
                <input
                  {...register("dateOfBirth")}
                  type="date"
                  className={inputClass}
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Status</label>
                <Controller
                  name="statusId"
                  control={control}
                  render={({ field }) => (
                    <Dropdown
                      {...field}
                      options={statusOptions}
                      optionLabel="label"
                      optionValue="value"
                      className={smallDropdownClass}
                    />
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col mt-4">
              <label className={labelClass}>About Me</label>
              <textarea
                {...register("aboutMe")}
                rows={2}
                className="w-full h-full appearance-none bg-[#F8FAFC] border border-gray-200 px-5 py-3 text-sm text-[#003366] placeholder:text-gray-400 focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all rounded-xl "
                placeholder="Short bio..."
              />
            </div>
          </div>

          {/* 2. Role & Security */}
          <div>
            <p className="text-sm font-bold text-[#003366] mb-4 border-b pb-2">
              Role & Access
            </p>
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <label className={labelClass}>Role</label>
                <Controller
                  name="roleId"
                  control={control}
                  render={({ field }) => (
                    <Dropdown
                      {...field}
                      options={roleOptions}
                      optionLabel="label"
                      optionValue="value"
                      className={smallDropdownClass}
                    />
                  )}
                />
              </div>
              <div className="flex flex-col">
                <label className={labelClass}>Profile Image</label>
                <input
                  type="file"
                  accept="image/*"
                  className="text-sm file:cursor-pointer file:h-full text-gray-500 file:mr-4 file:py-4 file:px-7 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#003366] file:text-white hover:file:bg-[#002244]"
                  onChange={(e) => {
                    if (e.target.files?.[0])
                      setValue("imageUrl", e.target.files[0]);
                  }}
                />
              </div>
            </div>
          </div>

          {/* 3. Professional Details (Conditional) */}
          {(role === "companion" || role === "guide") && (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <p className="text-sm font-bold text-[#003366] mb-4">
                Professional Details
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex flex-col">
                  <label className={labelClass}>City</label>
                  <Controller
                    name="cityId"
                    control={control}
                    render={({ field }) => (
                      <Dropdown
                        {...field}
                        options={cityOptions}
                        optionLabel="label"
                        optionValue="value"
                        placeholder="Select City"
                        className={smallDropdownClass}
                      />
                    )}
                  />
                </div>
                <div className="flex flex-col">
                  <label className={labelClass}>Hourly Rate ($)</label>
                  <input
                    {...register("hourlyRate", { valueAsNumber: true })}
                    type="number"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col">
                  <label className={labelClass}>Daily Rate ($)</label>
                  <input
                    {...register("dailyRate", { valueAsNumber: true })}
                    type="number"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className={labelClass}>Primary Language</label>
                  <Controller
                    name="languageName"
                    control={control}
                    render={({ field }) => (
                      <Dropdown
                        {...field}
                        options={languageOptions}
                        optionLabel="label"
                        optionValue="value"
                        placeholder="Select Language"
                        className={smallDropdownClass}
                      />
                    )}
                  />
                </div>
                <div className="flex flex-col">
                  <label className={labelClass}>Proficiency Level</label>
                  <Controller
                    name="proficiencyLevel"
                    control={control}
                    render={({ field }) => (
                      <Dropdown
                        {...field}
                        options={proficiencyOptions}
                        optionLabel="label"
                        optionValue="value"
                        placeholder="Select Level"
                        className={smallDropdownClass}
                      />
                    )}
                  />
                </div>
              </div>

              {role === "guide" && (
                <div className="mt-4 flex flex-col">
                  <label className={labelClass}>Years of Experience</label>
                  <input
                    {...register("yearsExperience", { valueAsNumber: true })}
                    type="number"
                    className={inputClass}
                  />
                </div>
              )}
            </div>
          )}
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
