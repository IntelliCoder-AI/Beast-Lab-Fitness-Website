import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text", placeholder: "you@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // This is a demo authentication function.
        // It accepts any email and a password of at least 6 characters.
        if (credentials?.email && credentials?.password.length >= 6) {
          // Any object returned will be saved in `user` property of the JWT
          return {
            id: "1",
            name: credentials.email.split("@")[0],
            email: credentials.email,
            image: null
          };
        } else {
          // If you return null then an error will be displayed advising the user to check their details.
          return null;
        }
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/auth/signin"
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        // Add custom fields to session data if needed
      }
      return session;
    }
  }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
