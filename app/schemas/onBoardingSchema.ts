import * as yup from "yup";

export const onboardingSchema = yup.object().shape({
  fullName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup
    .string()
    .email("Must be a valid email")
    .required("Email is required"),
  interest: yup.string().required("Please select your fitness goal"),
  workoutType: yup.string().required("Please select a workout type"),
  bodyType: yup.string().required("Please select a body type"),
});

export type OnboardingFormData = yup.InferType<typeof onboardingSchema>;
