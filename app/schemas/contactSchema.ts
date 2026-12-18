import * as yup from "yup";

export const contactSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  // Optional: empty passes. When filled, allow digits plus +, spaces, dashes and
  // brackets (e.g. +971 50 123 4567), with 7–15 digits in total.
  phone: yup
    .string()
    .trim()
    .optional()
    .test(
      "phone-format",
      "Please enter a valid phone number, e.g. +971 50 123 4567",
      (value) => {
        if (!value) return true;
        if (!/^\+?[\d\s\-()]+$/.test(value)) return false;
        const digits = value.replace(/\D/g, "").length;
        return digits >= 7 && digits <= 15;
      }
    ),
  subject: yup.string().required("Subject is required"),
  package: yup.string().required("Please select a package"),
  time: yup.string().optional(),
  day: yup.string().optional(),
  message: yup.string().optional(), // ✅ now optional
});

export type ContactSchemaType = yup.InferType<typeof contactSchema>;
