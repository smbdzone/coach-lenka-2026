import * as yup from "yup";

export const contactSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number too long")
    .optional(),
  subject: yup.string().required("Subject is required"),
  package: yup.string().required("Package is required"),
  time: yup.string().optional(),
  day: yup.string().optional(),
  message: yup.string().optional(), // ✅ now optional
});

export type ContactSchemaType = yup.InferType<typeof contactSchema>;
