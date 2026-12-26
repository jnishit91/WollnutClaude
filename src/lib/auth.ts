// src/lib/auth.ts
// NextAuth.js configuration for Wollnut Labs

import { PrismaAdapter } from "@auth/prisma-adapter";
import type { NextAuthOptions } from "next-auth";
import type { Adapter } from "next-auth/adapters";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { createLogger } from "@/lib/utils/logger";

const log = createLogger("auth");

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string | null;
      email: string;
      image: string | null;
      role: "USER" | "ADMIN";
      creditsBalance: number;
    };
  }

  interface User {
    role: "USER" | "ADMIN";
    creditsBalance: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "USER" | "ADMIN";
    creditsBalance: number;
  }
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/signin",
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      allowDangerousEmailAccountLinking: true,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
      allowDangerousEmailAccountLinking: true,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase().trim() },
        });

        if (!user || !user.hashedPassword) {
          throw new Error("Invalid email or password");
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          user.hashedPassword
        );

        if (!isValid) {
          throw new Error("Invalid email or password");
        }

        if (user.bannedAt) {
          throw new Error("Account has been suspended");
        }

        log.info("Credentials sign-in", { userId: user.id });

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          creditsBalance: Number(user.creditsBalance),
        };
      },
    }),
  ],
  callbacks: {
    async signIn() {
      // No signup/trial credit: new OAuth accounts keep the schema
      // default zero balance. Existing balances are untouched.
      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.creditsBalance = Number(user.creditsBalance ?? 0);
      }

      // Refresh user data from DB on session update
      if (trigger === "update" && session) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id },
          select: { role: true, creditsBalance: true, name: true, image: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.creditsBalance = Number(dbUser.creditsBalance);
          token.name = dbUser.name;
          token.picture = dbUser.image;
        }
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.user.creditsBalance = token.creditsBalance;
      return session;
    },
  },
  events: {
    async signIn({ user }) {
      log.info("User signed in", { userId: user.id });
    },
  },
  debug: process.env.NODE_ENV === "development",
};
