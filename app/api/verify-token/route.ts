import { prisma } from "@/lib/prisma"
export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);

    const token = searchParams.get("token");

    if(!token) {
        return Response.json(
            { error: "Token is missing" },
            { status: 400 }
        )
    }

    const user = await prisma.user.findFirst({
        where: {
            verificationToken: token,
        }
    });

    if(!user) {
        return Response.json(
            { error: "Invalid token" },
            { status: 400 }
        )
    }

    if(user.tokenExpires && user.tokenExpires < new Date()) {
        return Response.json(
            { error: "Token is expired" },
            { status: 400 }
        )
    }

    return Response.json({
            success: true,
            email: user.email
        });
}