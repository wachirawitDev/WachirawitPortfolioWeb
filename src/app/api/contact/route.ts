import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "รูปแบบข้อมูลไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",
      },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร";
  } else if (name.length > 100) {
    errors.name = "ชื่อต้องไม่เกิน 100 ตัวอักษร";
  }

  if (!email) {
    errors.email = "กรุณากรอกอีเมลสำหรับติดต่อกลับ";
  } else if (!EMAIL_REGEX.test(email) || email.length > 150) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (company.length > 120) {
    errors.company = "ชื่อองค์กร/บริษัทต้องไม่เกิน 120 ตัวอักษร";
  }

  if (!message || message.length < 10) {
    errors.message = "กรุณากรอกข้อความอย่างน้อย 10 ตัวอักษร";
  } else if (message.length > 2000) {
    errors.message = "ข้อความต้องไม่เกิน 2,000 ตัวอักษร";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "ข้อมูลบางส่วนไม่ครบถ้วนหรือไม่ถูกต้อง",
        errors,
      },
      { status: 400 }
    );
  }

  try {
    /**
     * จุดต่อยอดส่งอีเมลจริงใน Production:
     *
     * ตัวอย่างที่ 1: เชื่อมต่อ Resend (แนะนำสำหรับ Next.js + Vercel)
     * -----------------------------------------------------------------
     * import { Resend } from "resend";
     * const resend = new Resend(process.env.RESEND_API_KEY);
     * await resend.emails.send({
     *   from: "Portfolio Contact <onboarding@resend.dev>",
     *   to: "wachirawit.panyasriwichai@gmail.com",
     *   replyTo: email,
     *   subject: `[Portfolio] ข้อความใหม่จาก ${name}${company ? ` (${company})` : ""}`,
     *   text: `ผู้ส่ง: ${name}\nอีเมล: ${email}\nบริษัท/องค์กร: ${company || "-"}\n\n${message}`,
     * });
     *
     * ตัวอย่างที่ 2: เชื่อมต่อ Nodemailer (SMTP)
     * -----------------------------------------------------------------
     * import nodemailer from "nodemailer";
     * const transporter = nodemailer.createTransport({
     *   host: process.env.SMTP_HOST,
     *   port: Number(process.env.SMTP_PORT || 587),
     *   auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
     * });
     * await transporter.sendMail({ ... });
     */

    console.info("[Contact API] Validated submission:", {
      name,
      email,
      company: company || null,
      messageLength: message.length,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อครับ จะรีบตอบกลับทางอีเมลโดยเร็วที่สุด",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        message: "เกิดข้อผิดพลาดฝั่งเซิร์ฟเวอร์ กรุณาลองใหม่หรือส่งอีเมลโดยตรง",
      },
      { status: 500 }
    );
  }
}
