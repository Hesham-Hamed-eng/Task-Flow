
import * as yup from "yup";

export const memberSchema = yup.object({
  name: yup
    .string()
    .required("Member name is required")
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Please enter a valid email address"),

  role: yup
    .string()
    .required("Member role is required")
    .min(2, "Role must be at least 2 characters"),
});
