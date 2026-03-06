import { Resend } from "resend" 

const resend = new Resend(process.env.RESENT_API_KEY);

export async function sendVerificationEmail(email: string, token: string) {
    const verificationUrl = `${process.env.NEXT_PUBLIC_APP_URL}/set-password?token=${token}`;

    await resend.emails.send({
        from: "Startup App <onboarding@resend.dev>",
        to: email,
        subject: "Complete your registration",
        html: `
        <h2>Welcome to Startup App</h2>
        <p>Click the link below to complete your registration:</p>
        <a href="${verificationUrl}">Set your password</a>
        <p>This link expires in 1 hour.</p>`
    })
}