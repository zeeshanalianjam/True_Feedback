import dbConnect from "@/lib/dbConnect";
import UserModel from "@/models/user.model";
import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "jsmith@example.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials: any): Promise<any> {
        await dbConnect();
        try {
          const user = await UserModel.findOne({
                $or: [
                    { email: credentials.identifier },
                    { username: credentials.identifier }
                ]
            })

            if(!user) {
                throw new Error("No user found with the provided email or username");
            }

            if(!user.isVerified) {
                throw new Error("User email is not verified");
            }

            const isCorrecctPassword = await bcrypt.compare(credentials.password, user.password)

            if(isCorrecctPassword){
                return user
            } else {
                throw new Error("Incorrect Passowrd")
            }
        } catch (error: any) {
          throw new Error(error.message);
        }
      },
    }),  
  ],
  callbacks: {
    async session({ session, token }) {
        if(token) {
            session.user._id = token._id
            session.user.isVerified = token.isVerified
            session.user.isAcceptingMessages = token.isAcceptingMessages
            session.user.username = token.username
        }
      return session
    },
    async jwt({ token, user }) {
        if(user) {
            token._id = user._id?.toString()
            token.isVerified = user.isVerified
            token.isAcceptingMessages = user.isAcceptingMessages
            token.username = user.username
        }
      return token
    }
  },
  pages: {
    signIn: "/sign-in"
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
