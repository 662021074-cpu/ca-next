import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

type Role = "admin" | "user";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },

  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials) return null;

        // mock users (ตามโจทย์อาจารย์)
        const users = [
          {
            id: "1",
            name: "Admin",
            username: "admin",
            password: "admin123",
            role: "admin" as Role,
          },
          {
            id: "2",
            name: "Demo User",
            username: "demo",
            password: "1234",
            role: "user" as Role,
          },
        ];

        const user = users.find(
          (u) =>
            u.username === credentials.username &&
            u.password === credentials.password
        );

        if (!user) return null;

        return {
          id: user.id,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as any).id;
        token.role = (user as any).role;
      }
      return token;
    },

    async session({ session, token }) {
      (session.user as any).id = token.id;
      (session.user as any).role = token.role;
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },
};