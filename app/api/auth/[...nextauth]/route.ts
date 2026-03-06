import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt"

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: {},
                password: {},
            },
            async authorize(credentials) {
                if(!credentials?.email || !credentials?.password)
                    return null;

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email },
                });

                if(!user || !user.password || !user.isVerified)
                    return null;

                const valid = await bcrypt.compare(credentials.password, user.password);

                if(!valid) return null;

                return {
                    id: user.id,
                    email: user.email,
                    name: user.username,
                };
            },
        }),
    ],

    session: {
        strategy: "jwt",
    },

    pages: {
        signIn: "/login",
    },

    secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST }