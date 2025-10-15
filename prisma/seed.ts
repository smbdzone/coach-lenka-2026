import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10); // saltRounds = 10

  await prisma.admin.create({
    data: {
      name: "Super Admin",
      email: "admin@example.com",
      password: hashedPassword,
    },
  });

  console.log("✅ Admin created with hashed password");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
