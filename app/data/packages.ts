export const packages = [
  { id: "1", label: "1 Session – AED 80" },
  { id: "5", label: "5 Sessions – AED 380" },
  { id: "10", label: "10 Sessions – AED 700" },
  { id: "20", label: "20 Sessions – AED 1200" },
];

export const packageDetails: Record<string, string> = {
  "1": "Perfect for trying out a class or occasional training.",
  "5": "Great for starting your fitness journey with consistency.",
  "10": "Best value for regular training and faster results.",
  "20": "For dedicated fitness enthusiasts committed to progress.",
};

export const packageTimes: Record<string, string[]> = {
  "1": ["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"],
};
