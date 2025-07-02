export interface TeamMember {
  id: number;
  name: string;
  email: string;
  role: string;
  image: string; // URL or path to the team member's image
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Lenka",
    email: "lenka@gmail.com",
    role: "Admin",
    image: "/images/icons/image (4).png",
  },
  {
    id: 2,
    name: "John Doe",
    email: "john@example.com",
    role: "Editor",
    image: "/images/icons/image (1).png",
  },
  {
    id: 3,
    name: "Maria Smith",
    email: "maria@example.com",
    role: "Monitor",
    image: "/images/icons/image (3).png",
  },
];
