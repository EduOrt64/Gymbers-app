import NextAuth from "next-auth"
import Resend from "next-auth/providers/resend"
import { prisma } from "./prisma"
import { PrismaAdapter } from "@auth/prisma-adapter"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [Resend],
})