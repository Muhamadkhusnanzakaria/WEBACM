
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { timingSafeEqual } from "crypto";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const adminEmail = process.env.ADMIN_EMAIL ?? "";
        const adminPassword = process.env.ADMIN_PASSWORD ?? "";

        const email = Buffer.from(credentials.email);
        const storedEmail = Buffer.from(adminEmail);
        const password = Buffer.from(credentials.password);
        const storedPassword = Buffer.from(adminPassword);

        const emailMatch =
          email.length === storedEmail.length &&
          timingSafeEqual(email, storedEmail);

        const passwordMatch =
          password.length === storedPassword.length &&
          timingSafeEqual(password, storedPassword);

        if (!emailMatch || !passwordMatch) {
          return null;
        }

        return {
          id: "1",
          name: "Super Admin",
          email: adminEmail,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
  },

  pages: {
    signIn: "/admin/login",
  },
};
