import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  aboutMe: z.string().max(500, "About me must be less than 500 characters").optional(),
  imageUrl: z.string().url("Invalid image URL").optional().or(z.literal("")),
  country: z.string().min(2, "Country is required").optional(),
  age: z.number().min(1, "Age must be positive").optional(),
  statusName: z.string().optional(),
});
