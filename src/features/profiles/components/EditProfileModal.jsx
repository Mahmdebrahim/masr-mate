import React, { useEffect, useRef } from "react";
import { Dialog } from "primereact/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Image as ImageIcon, UserCircle } from "lucide-react";
import Button from "../../../shared/components/ui/Button";
import { useUpdateProfile } from "../hooks/useProfile";
import { Toast } from "primereact/toast";

// Schema 
const editProfileSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  aboutMe: z.string().optional(),
  imageUrl: z.any().optional(),
});

export default function EditProfileModal({ visible, onHide, profileData }) {
  const toast = useRef(null);
  const fileInputRef = useRef(null);
  const updateProfileMutation = useUpdateProfile();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      aboutMe: "",
      imageUrl: null,
    },
  });

  const watchedImage = watch("imageUrl");

  useEffect(() => {
    if (visible && profileData) {
      reset({
        fullName: profileData.fullName || "",
        email: profileData.email || "",
        phone: profileData.phone || "",
        aboutMe: profileData.aboutMe || "",
        imageUrl: null, 
      });
    }
  }, [visible, profileData, reset]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("imageUrl", file, { shouldValidate: true });
    }
  };

  const triggerFileBrowser = () => {
    fileInputRef.current?.click();
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("FullName", data.fullName);
      formData.append("Email", data.email);
      formData.append("Phone", data.phone);
      formData.append("AboutMe", data.aboutMe || "");

      if (data.imageUrl instanceof File) {
        formData.append("ImageUrl", data.imageUrl);
      } else if (profileData?.imageUrl) {
        formData.append("ImageUrl", profileData.imageUrl);
      }

      await updateProfileMutation.mutateAsync({
        method: "put",
        url: `api/Profile/UpdateProfileTourist/${profileData?.userId}`,
        data: formData,
        invalidate: [["profile", "tourist"]],
      });
      toast.current.show({
        severity: "success",
        summary: "Updated",
        detail: "User updated successfully",
        life: 3000,
      });


      onHide();
    } catch (err) {
      console.error("Failed to update profile:", err);
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to update profile",
        life: 3000,
      });
    }
  };

  const displayImageSrc =
    watchedImage instanceof File
      ? URL.createObjectURL(watchedImage)
      : profileData?.imageUrl || "/assets/girl.png";

  return (
    <>
      <Toast
        ref={toast}
      />
      <Dialog
        header={
          <span className="text-xl font-bold text-[#003366]">Edit Profile</span>
        }
        visible={visible}
        onHide={onHide}
        style={{ width: "600px" }}
        className="edit-profile-modal"
        breakpoints={{ "768px": "95vw" }}
        draggable={false}
        contentClassName="p-0 bg-white overflow-hidden"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          {/* Scrollable Content */}
          <div className="overflow-y-auto p-6 space-y-6 custom-scrollbar max-h-[70vh]">
            {/* Image Upload Section */}
            <div className="flex flex-col items-center gap-4 mb-6">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-[#F5F7F8] shadow-md group">
                <img
                  src={displayImageSrc}
                  alt="Profile Preview"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  onClick={triggerFileBrowser}
                >
                  <UserCircle className="text-white w-10 h-10" />
                </div>
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={triggerFileBrowser}
                icon={ImageIcon}
                className="rounded-full"
              >
                Change Photo
              </Button>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold ml-3 text-[#94A3B8] uppercase">
                    Full Name
                  </label>
                  <input
                    {...register("fullName")}
                    className={`w-full bg-[#F8FAFC] border rounded-full px-4 py-3 text-sm text-[#003366] focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all ${errors.fullName ? "border-red-500" : "border-[#E2E8F0]"}`}
                    placeholder="Your Name"
                  />
                  {errors.fullName && (
                    <span className="text-red-500 text-xs">
                      {errors.fullName.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold ml-3 text-[#94A3B8] uppercase">
                    Email
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    className={`w-full bg-[#F8FAFC] border rounded-full px-4 py-3 text-sm text-[#003366] focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all ${errors.email ? "border-red-500" : "border-[#E2E8F0]"}`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#94A3B8] uppercase">
                  Phone Number
                </label>
                <input
                  {...register("phone")}
                  className={`w-full bg-[#F8FAFC] border rounded-full px-4 py-3 text-sm text-[#003366] focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all ${errors.phone ? "border-red-500" : "border-[#E2E8F0]"}`}
                  placeholder="+20..."
                />
                {errors.phone && (
                  <span className="text-red-500 text-xs">
                    {errors.phone.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold ml-3 text-[#94A3B8] uppercase">
                  About Me
                </label>
                <textarea
                  {...register("aboutMe")}
                  rows={4}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-sm text-[#003366] focus:outline-none focus:border-[#003366] focus:ring-1 focus:ring-[#003366] transition-all resize-none"
                  placeholder="Tell us about yourself..."
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 p-4 border-t border-gray-100 bg-[#F8FAFC] rounded-b-3xl">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="rounded-full px-6"
              onClick={onHide}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isSubmitting || updateProfileMutation.isPending}
              variant="primary"
              size="sm"
              className="rounded-full px-8 bg-[#003366] hover:bg-[#002244]"
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}