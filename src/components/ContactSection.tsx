"use client";

import { useState } from "react";
import { FileText, Mail, Send } from "lucide-react";
import { AVAILABILITY_PERIODS, PERSONAL_INFO } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { GitHubIcon } from "@/components/GitHubIcon";

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface ApiResponse {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }
    if (form.message.trim().length < 10) {
      errors.message = "กรุณากรอกข้อความอย่างน้อย 10 ตัวอักษร";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFeedback("กรุณาตรวจสอบข้อมูลในฟอร์มให้ครบถ้วน");
      return;
    }

    setStatus("submitting");
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFieldErrors(data.errors ?? {});
        setFeedback(
          data.message || "ไม่สามารถส่งข้อความได้ กรุณาลองใหม่อีกครั้ง"
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่หรือคัดลอกอีเมลเพื่อติดต่อโดยตรง"
      );
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              ติดต่อและเอกสารสมัครงาน
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed break-words">
              ยินดีพูดคุยเกี่ยวกับตำแหน่งฝึกงานหรือสหกิจศึกษาสาย Full-Stack Developer
              สามารถส่งข้อความผ่านฟอร์มหรือติดต่อผ่านช่องทางด้านล่างได้ทันที
            </p>

            <div className="mt-6 rounded-xl border border-border bg-card p-5 space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  อีเมลติดต่อโดยตรง
                </p>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs sm:text-sm text-foreground break-all">
                  <Mail className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                  <span>{PERSONAL_INFO.email}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <CopyEmailButton email={PERSONAL_INFO.email} className="w-full" />

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
                >
                  <GitHubIcon className="h-4 w-4 shrink-0" />
                  <span>เปิดลิงก์ GitHub</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
                >
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>เปิด / ดาวน์โหลด Resume PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-medium text-muted-foreground">
                ช่วงเวลาที่พร้อมปฏิบัติงาน
              </p>
              <ul className="mt-2 space-y-1 text-xs sm:text-sm">
                {AVAILABILITY_PERIODS.map((item) => (
                  <li key={item.id} className="flex flex-wrap justify-between gap-2">
                    <span className="text-muted-foreground">{item.type}:</span>
                    <span className="font-mono font-medium text-foreground">
                      {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-border bg-card p-6 sm:p-7 space-y-5"
            >
              <div>
                <h3 className="text-lg font-semibold text-card-foreground">
                  ส่งข้อความถึงผม
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                  ข้อมูลจะถูกตรวจสอบผ่าน <code className="font-mono">/api/contact</code>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-foreground"
                  >
                    ชื่อผู้ติดต่อ <span className="text-danger">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "error-name" : undefined}
                    placeholder="เช่น คุณสมชาย (HR / Tech Lead)"
                    className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p id="error-name" className="mt-1 text-xs text-danger">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    อีเมล <span className="text-danger">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "error-email" : undefined}
                    placeholder="name@company.com"
                    className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 font-mono text-sm text-foreground placeholder:font-sans placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-accent focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p id="error-email" className="mt-1 text-xs text-danger">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-sm font-medium text-foreground"
                >
                  บริษัท / องค์กร (ถ้ามี)
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.company)}
                  aria-describedby={fieldErrors.company ? "error-company" : undefined}
                  placeholder="ชื่อบริษัทหรือทีมที่ติดต่อ"
                  className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-accent focus:outline-none"
                />
                {fieldErrors.company && (
                  <p id="error-company" className="mt-1 text-xs text-danger">
                    {fieldErrors.company}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground"
                >
                  รายละเอียด <span className="text-danger">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "error-message" : undefined}
                  placeholder="แจ้งรายละเอียดตำแหน่งฝึกงาน / สหกิจศึกษา หรือวันเวลานัดสัมภาษณ์ได้เลยครับ"
                  className="mt-1.5 block w-full resize-y rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus:border-accent focus:outline-none"
                />
                {fieldErrors.message && (
                  <p id="error-message" className="mt-1 text-xs text-danger">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-success/40 bg-accent-soft text-success"
                      : "border-danger/40 bg-danger/10 text-danger"
                  }`}
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors duration-150 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "กำลังส่งข้อความ..." : "ส่งข้อความ"}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
