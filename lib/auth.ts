import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { PrismaAdapter } from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import type { AuthOptions } from "next-auth";
import { rateLimit, getClientIp, RATE_LIMIT_MESSAGE } from "@/lib/rate-limit";

const INVALID_CREDENTIALS = "Invalid email or password";

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,

  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        // 5 login attempts per minute per IP (in-memory, resets on restart)
        if (!rateLimit(`login:${getClientIp(req?.headers)}`)) {
          throw new Error(RATE_LIMIT_MESSAGE);
        }

        if (!credentials?.email || !credentials?.password) {
          throw new Error(INVALID_CREDENTIALS);
        }

        // Find admin
        const admin = await prisma.admin.findUnique({
          where: { email: credentials.email },
        });

        if (!admin) throw new Error(INVALID_CREDENTIALS);

        // Compare hashed password
        const isValid = await bcrypt.compare(
          credentials.password,
          admin.password
        );

        if (!isValid) throw new Error(INVALID_CREDENTIALS);

        return { id: admin.id, name: admin.name, email: admin.email };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user;
      return token;
    },
    async session({ session, token }) {
      session.user = token.user as any;
      return session;
    },
  },
};
