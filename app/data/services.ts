export interface Service {
  id: number;
  title: string;
  status: "Active" | "Draft";
  icon: string; // URL or path to the service icon
}
export const services: Service[] = [
  {
    id: 1,
    title: "Custom Fitness & Meal Plans",
    status: "Active",
    icon: "/images/icons/custom meal plan icon 1.png", // hypothetical image path
  },
  {
    id: 2,
    title: "Personalized Progress Tracking",
    status: "Active",
    icon: "/images/icons/home based exercise icon 1.png",
  },
  {
    id: 3,
    title: "Weekly Workout Plans",
    status: "Active",
    icon: "/images/icons/progress tracking icon 1.png",
  },
  {
    id: 4,
    title: "Home-Based Exercises",
    status: "Draft",
    icon: "/images/icons/weekly workout plans icon.png",
  },
];
