import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { getClientByKey } from "@/lib/clients";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Access Key",
      credentials: {
        key: { label: "Chave de Acesso", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.key) return null;
        const client = getClientByKey(credentials.key as string);
        if (!client) return null;
        return {
          id: client.id,
          name: client.name,
          email: client.key,
          image: null,
        };
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    },
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET ?? "barbergrowth-secret-2024-production",
});
