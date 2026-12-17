import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  if (process.env.NODE_ENV === "production") {
    console.error("❌ Refusing to run the seed script with NODE_ENV=production.");
    process.exit(1);
  }

  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password) {
    console.error(
      "❌ SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set to run the seed script."
    );
    process.exit(1);
  }

  const hashedPassword = await bcrypt.hash(password, 10); // saltRounds = 10

  await prisma.admin.create({
    data: {
      name: "Super Admin",
      email,
      password: hashedPassword,
    },
  });

  console.log("✅ Admin created with hashed password");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => await prisma.$disconnect());
