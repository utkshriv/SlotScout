"use server";

import nodemailer from "nodemailer";

export async function submitEmail(formData: FormData) {
    const email = formData.get("email") as string;

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        return { success: false, message: "Please enter a valid email address." };
    }

    try {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: '"SlotScout Bot" <utkarsh@slotscout.app>', // Sender address must match authenticated user
            to: "utkarsh@slotscout.app", // Receiver address
            subject: "New SlotScout Waitlist Sign-up", // Subject line
            text: `New user interested: ${email}`, // Plain text body
            html: `<p>New user interested: <strong>${email}</strong></p>`, // HTML body
        };

        // If SMTP is not configured, log to console (makeshift fallback)
        if (!process.env.SMTP_HOST) {
            console.log("------------------------------------------");
            console.log("⚠️ SMTP NOT CONFIGURED. MOCKING EMAIL SEND.");
            console.log("To: utkarsh@slotscout.app");
            console.log(`Body: New user interested: ${email}`);
            console.log("------------------------------------------");
            // We return success here effectively mocking the behavior for the UI
            return { success: true, message: "Thanks! You've been added to the list (Mock)." };
        }

        await transporter.sendMail(mailOptions);
        return { success: true, message: "Thank you! You have been added to the priority list." };

    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, message: "Something went wrong. Please try again later." };
    }
}
