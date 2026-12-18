"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { monaSans } from "../fonts/monaSans";
import "./animations/animate.css";
import AnimatedWords2 from "./animations/AnimatedWords2";
import heartIcon from "../../public/heart icon.png";
import { profileData } from "../data/profile";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field: keyof FormValues, value: string): string {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address.";
      return "";
    case "subject":
      if (!trimmed) return "Please enter a subject.";
      if (trimmed.length < 3) return "Subject must be at least 3 characters.";
      return "";
    case "message":
      if (!trimmed) return "Please enter a message.";
      if (trimmed.length < 10)
        return "Message should be at least 10 characters long.";
      return "";
  }
}

const Contact = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = e.target.name as keyof FormValues;
    const nextValue = e.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (touched[field]) {
      const error = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: error || undefined }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: error || undefined }));
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(data.subject.trim());
    const body = encodeURIComponent(
      `Hi Swaathi,\n\nMy name is ${data.name.trim()} (${data.email.trim()}).\n\n${data.message.trim()}`
    );
    return `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    (Object.keys(values) as Array<keyof FormValues>).forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) nextErrors[field] = error;
    });

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const cleanData: FormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setSubmittedData(cleanData);
    setCopied(false);
    window.location.href = buildMailtoHref(cleanData);
  };

  const handleCopyMessage = async () => {
    if (!submittedData || !navigator.clipboard) return;
    const text = `To: ${profileData.email}\nSubject: ${submittedData.subject}\nFrom: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmittedData(null);
    setCopied(false);
  };

  const inputBaseClass =
    "mt-2 w-full rounded-xl border bg-[#0E1016]/80 px-4 py-3 text-[14px] text-[#e4ded7] placeholder:text-[#95979D]/60 transition focus:outline-none focus:ring-2";

  return (
    <section
      className="relative z-10 flex w-full flex-col items-center justify-center overflow-hidden border-t border-white/10 bg-[#0E1016] py-20 md:py-28 lg:py-32"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1200px]">
        {/* Display Title */}
        <div
          className={`relative flex w-full flex-col items-start justify-center ${monaSans.className} sm:items-center`}
        >
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[#65d6c0] md:text-[14px]">
            Get in touch
          </p>
          <AnimatedWords2
            title={"Let's Talk"}
            style={
              "flex flex-col items-start text-left text-[82px] font-extrabold uppercase leading-[0.88em] text-[#e4ded7] sm:flex-row sm:items-center sm:justify-center sm:text-center sm:text-[120px] md:text-[160px] lg:text-[200px] xl:text-[230px]"
            }
          />
          <Image
            src={heartIcon}
            alt="Decorative heart icon"
            className="heartbeat pointer-events-none absolute -bottom-3 right-2 w-[68px] opacity-90 sm:-bottom-6 sm:right-10 sm:w-[95px] md:w-[120px] lg:right-20 lg:w-[140px]"
          />
        </div>

        {/* Contact Grid: Info + Validated Form */}
        <div className="mt-16 grid w-full gap-10 lg:mt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Direct Contact Details */}
          <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-[#171a23] p-6 sm:p-8">
            <div>
              <h2
                id="contact-title"
                className="text-[24px] font-bold text-[#e4ded7] md:text-[28px]"
              >
                Open to internships, entry-level roles &amp; collaborations.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#b7b8bd]">
                Reach out via email, phone, LinkedIn, or GitHub, or send a
                message using the form.
              </p>

              <dl className="mt-8 space-y-5">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <Link
                      href={`mailto:${profileData.email}`}
                      className="break-all text-[15px] font-semibold text-[#e4ded7] underline decoration-[#65d6c0]/50 underline-offset-4 transition hover:text-[#65d6c0] sm:text-[16px]"
                    >
                      {profileData.email}
                    </Link>
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#95979D]">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <Link
                      href={profileData.phoneHref}
                      className="text-[15px] font-semibold text-[#e4ded7] transition hover:text-[#65d6c0] sm:text-[16px]"
                    >
                      {profileData.phone}
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <Link
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#e4ded7] transition hover:border-[#65d6c0]/50 hover:text-[#65d6c0]"
              >
                GitHub ↗
              </Link>
              <Link
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#e4ded7] transition hover:border-[#6ea8ff]/50 hover:text-[#6ea8ff]"
              >
                LinkedIn ↗
              </Link>
              <a
                href={profileData.resumePath}
                download="Swaathi_S_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#65d6c0]/35 bg-[#65d6c0]/10 px-4 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#8ce7d5] transition hover:bg-[#65d6c0]/20"
              >
                Resume ↓
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-white/10 bg-[#171a23] p-6 sm:p-8">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-between gap-6 py-4"
              >
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#65d6c0]/40 bg-[#65d6c0]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8ce7d5]">
                    Ready to Send
                  </span>
                  <h3 className="mt-4 text-[24px] font-bold text-[#e4ded7]">
                    Thanks, {submittedData.name}!
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#b7b8bd]">
                    Your email draft to{" "}
                    <span className="font-semibold text-[#e4ded7]">
                      {profileData.email}
                    </span>{" "}
                    has been prepared. If your mail client did not open
                    automatically, use the options below.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildMailtoHref(submittedData)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#e4ded7] px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0E1016] transition hover:bg-[#65d6c0]"
                  >
                    Open in Email App ↗
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#e4ded7] transition hover:border-[#65d6c0]/60"
                  >
                    {copied ? "Copied!" : "Copy Message"}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#95979D] transition hover:text-[#e4ded7]"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b7b8bd]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      className={`${inputBaseClass} ${
                        errors.name
                          ? "border-rose-400/70 focus:ring-rose-400/40"
                          : "border-white/15 focus:border-[#65d6c0] focus:ring-[#65d6c0]/30"
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-[12px] font-medium text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b7b8bd]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      className={`${inputBaseClass} ${
                        errors.email
                          ? "border-rose-400/70 focus:ring-rose-400/40"
                          : "border-white/15 focus:border-[#65d6c0] focus:ring-[#65d6c0]/30"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-[12px] font-medium text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b7b8bd]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Internship opportunity / Project collaboration"
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={() => handleBlur("subject")}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    className={`${inputBaseClass} ${
                      errors.subject
                        ? "border-rose-400/70 focus:ring-rose-400/40"
                        : "border-white/15 focus:border-[#65d6c0] focus:ring-[#65d6c0]/30"
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-[12px] font-medium text-rose-400"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b7b8bd]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Write your message here..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur("message")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`${inputBaseClass} resize-y ${
                      errors.message
                        ? "border-rose-400/70 focus:ring-rose-400/40"
                        : "border-white/15 focus:border-[#65d6c0] focus:ring-[#65d6c0]/30"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-[12px] font-medium text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e4ded7] px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.14em] text-[#0E1016] transition hover:bg-[#65d6c0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65d6c0] sm:w-auto"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
