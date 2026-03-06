import { prisma } from "@/lib/prisma"
import bcrypt from "bcrypt"

export async function POST(req: Request) {
    try {
        const { token, username, password } = await req.json();

        if(!token || !username || !password) {
            return Response.json(
                { error: "Missing fields" },
                { status: 400 }
            );
        }

        const user = await prisma.user.findFirst({
            where: { verificationToken: token },
        });

        if(!user) {
            return Response.json(
                { error: "Invalid token" },
                { status: 400 }
            )
        }

        if(user.tokenExpires && user.tokenExpires < new Date()) {
            return Response.json(
                { error: "Token expired" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await prisma.user.update({
            where: { id: user.id },
            data: {
                username, 
                password: hashedPassword,
                isVerified: true,
                verificationToken: null,
                tokenExpires: null
            },
        });

        return Response.json({ success: true });
    }
    catch (error) {
        console.error(error);
        return Response.json(
            { error: "Server error on saving a password"},
            {status: 500}
        )
    }
}

