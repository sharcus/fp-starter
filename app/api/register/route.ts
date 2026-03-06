import { prisma } from "@/lib/prisma";
import { randomUUID } from "crypto";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if(!email) {
            return Response.json(
                {
                    error: "Email is required",
                    status: 400
                }
            );
        }

        const existentUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existentUser) {
            return Response.json({
                error: "User with this email already exists"
            },
            {
                status: 400
            } 
        )
        }

        const token = randomUUID();

        await prisma.user.create({
            data: {
                email,
                verificationToken: token,
                tokenExpires: new Date(Date.now() + 1000 * 60 * 60),
            }
        });

        await sendVerificationEmail(email, token);
        return Response.json({success: true});
    }
    catch(error) {
        console.error(error);
        return Response.json(
            {error: "Something went wrong"},
            {status: 500}
        );
    }
}