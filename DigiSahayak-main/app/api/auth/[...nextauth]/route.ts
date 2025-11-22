import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        loginType: { label: "Login Type", type: "text" }, 
      },

      async authorize(credentials) {
        const loginType = credentials?.loginType;

        // FIXED ADMIN CREDENTIALS (Only these will work)
        const ADMIN_EMAIL = "admin@digishayak.com";
        const ADMIN_PASSWORD = "Admin@123";

        // IF ADMIN LOGIN SELECTED → check fixed credentials
        if (loginType === "admin") {
          if (
            credentials?.email === ADMIN_EMAIL &&
            credentials?.password === ADMIN_PASSWORD
          ) {
            return {
              id: "1",
              name: "Super Admin",
              email: ADMIN_EMAIL,
              role: "admin",
            };
          }

          return null; // admin login fail
        }

        // USER LOGIN (Normal Users)
        const users = [
          {
            id: "3",
            name: "User",
            email: "user@demo.com",
            password: "password123",
            role: "user",
          },
        ];

        const user = users.find(
          (u) =>
            u.email === credentials?.email &&
            u.password === credentials?.password
        );

        return user || null;
      },
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },

  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      return session;
    },
  },
});

export { handler as GET, handler as POST };
