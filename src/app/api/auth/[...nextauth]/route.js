import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);

const db = client.db();

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
     GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user, profile }) {
      console.log("profile" , profile);
          console.log("user" , user);
      await client.connect();

      const usersCollection = db.collection("users");

      const existingUser = await usersCollection.findOne({
        email: profile.email 
      });

      if (!existingUser) {
        await usersCollection.insertOne({
          firstname: profile.given_name || "",
          lastname: profile.family_name || "",
          email: profile.email,
          password: null,    
          role: "user",
          createdAt: new Date(),
        });
      }

      return true;
    },

    async jwt({ token }) {
      const user = await db.collection("users").findOne({
        email: token.email,
      });

      if (user) {
        token.id = user._id;
        token.role = user.role;
        token.firstname = user.firstname;
        token.lastname = user.lastname;
      }

      return token;
    },

    async session({ session, token }) {
      console.log("token" , token)
      session.user.id = token.id;
      session.user.role = token.role;
      session.user.firstname = token.firstname;
      session.user.lastname = token.lastname;
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
