export interface Class {
  id: number;
  name: string;
  description: string;
  availability: string;
  status: "Active" | "Draft";
  image: string; // URL or path to the class image
}

export const classes: Class[] = [
  {
    id: 1,
    name: "Strength Training",
    description: "Lorem Ipsum Is Simply Dummy Text...",
    availability: "07:00am - 09:00am",
    status: "Active",
    image: "/images/icons/strength.png", // Replace with your actual image path
  },
  {
    id: 2,
    name: "Weight Loss",
    description: "Lorem Ipsum Is Simply Dummy Text...",
    availability: "07:00am - 09:00am",
    status: "Active",
    image: "/images/icons/weightLoss.png", // Replace with your actual image path
  },
  {
    id: 3,
    name: "Functional Training",
    description: "Lorem Ipsum Is Simply Dummy Text...",
    availability: "10:00am - 12:00pm",
    status: "Active",
    image: "/images/icons/functionalTrainning.png", // Replace with your actual image path
  },
  {
    id: 4,
    name: "Online Training",
    description: "Lorem Ipsum Is Simply Dummy Text...",
    availability: "07:00am - 09:00am",
    status: "Draft",
    image: "/images/icons/onlineTrainning.png", // Replace with your actual image path
  },
];
