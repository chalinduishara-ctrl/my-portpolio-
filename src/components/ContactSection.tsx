import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Github,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";
import { quantumKernel } from "../core/quantumKernel";
import { synapticBridge } from "../core/synapticReconciler";
import { spatialAudio } from "../core/spatialAudio";
import { QuantumGlassContainer } from "./QuantumGlassContainer";
import { smoothScrollTo } from "./SmoothScrollProvider";
import {
  ScrollReveal,
  ScrollSectionHeader,
} from "./ScrollReveal";

const INQUIRY_TYPES = [
  "Full-Time / Internship Role",
  "Freelance / Product Build",
  "Hackathon Alliance",
  "General Collaboration",
] as const;

interface DispatchPayload {
  name: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
  mailtoHref: string;
  whatsappHref: string;
  formattedSummary: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [dispatchReceipt, setDispatchReceipt] =
    useState<DispatchPayload | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDispatch, setCopiedDispatch] = useState(false);

  const handleCopyEmail = () => {
    try {
      void navigator.clipboard?.writeText(SOCIAL_LINKS.email)?.catch?.(() => {});
    } catch {
      // Clipboard blocked in restricted context
    }
    spatialAudio.play("click");
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    spatialAudio.play("click");
    quantumKernel.triggerPulse(1.1, 0.5, 0.5);

    const cleanSubject = `[${inquiryType}] ${subject.trim() || "Engineering Inquiry"}`;
    const bodyText = `From: ${name.trim()} (${email.trim()})\nInquiry Type: ${inquiryType}\n\n${message.trim()}`;
    const mailtoHref = `mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyText)}`;
    const whatsappHref = `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(
      `Hi Kalahansa,\n${cleanSubject}\n\n${bodyText}`
    )}`;

    setDispatchReceipt({
      name: name.trim(),
      email: email.trim(),
      inquiryType,
      subject: cleanSubject,
      message: message.trim(),
      mailtoHref,
      whatsappHref,
      formattedSummary: `To: ${SOCIAL_LINKS.email}\nSubject: ${cleanSubject}\n${bodyText}`,
    });
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const handleCopyDispatch = () => {
    if (!dispatchReceipt) return;
    try {
      void navigator.clipboard?.writeText(dispatchReceipt.formattedSummary)?.catch?.(() => {});
    } catch {
      // Clipboard blocked in restricted context
    }
    spatialAudio.play("click");
    setCopiedDispatch(true);
    window.setTimeout(() => setCopiedDispatch(false), 2200);
  };

  return (
    <section
      id="contact"
      className="no-print mx-auto max-w-6xl px-4 py-14 pb-20 sm:px-6"
    >
      <ScrollSectionHeader
        kicker="06. Hire & Connect"
        title="Direct Channels & Hiring Inquiries"
        subtitle="Verified email, WhatsApp, GitHub repositories, and an ATS-ready Resume / CV for hiring managers and engineering teams."
      />

      {/* Verified Direct Action Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Email Card */}
        <ScrollReveal delay={0.04} yOffset={18} scaleFrom={0.98} hoverScale className="min-w-0">
          <QuantumGlassContainer
            accent="cyan"
            tilt3D
            padding="md"
            className="flex h-full flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/45 bg-teal-100/80 text-teal-800">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-lg border border-teal-500/35 bg-white/50 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-900 backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                Direct Email
              </h3>
              <p className="mt-0.5 truncate font-mono text-xs font-bold text-teal-800">
                {SOCIAL_LINKS.email}
              </p>
              <p className="mt-2.5 text-xs font-medium leading-relaxed text-slate-900">
                Interview invitations, full-time / internship roles, and technical proposals.
              </p>
            </div>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              onClick={() => spatialAudio.play("click")}
              className="mt-5 inline-flex items-center justify-between rounded-xl border border-teal-500/40 bg-white/55 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-slate-950 backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:bg-[#0D9488] hover:text-white"
            >
              <span>Send Email</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </QuantumGlassContainer>
        </ScrollReveal>

        {/* WhatsApp Card */}
        <ScrollReveal delay={0.08} yOffset={18} scaleFrom={0.98} hoverScale className="min-w-0">
          <QuantumGlassContainer
            accent="emerald"
            tilt3D
            padding="md"
            className="flex h-full flex-col justify-between"
          >
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/45 bg-emerald-100/80 text-emerald-800">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                WhatsApp Direct
              </h3>
              <p className="mt-0.5 truncate font-mono text-xs font-bold text-emerald-800">
                {SOCIAL_LINKS.whatsappDisplay}
              </p>
              <p className="mt-2.5 text-xs font-medium leading-relaxed text-slate-900">
                Fast turnaround for urgent hiring chats, calls, or architecture scoping.
              </p>
            </div>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => spatialAudio.play("click")}
              className="mt-5 inline-flex items-center justify-between rounded-xl border border-emerald-500/40 bg-white/55 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-slate-950 backdrop-blur-[3px] transition-colors hover:border-emerald-700 hover:bg-emerald-700 hover:text-white"
            >
              <span>Start WhatsApp Chat</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </QuantumGlassContainer>
        </ScrollReveal>

        {/* GitHub Card */}
        <ScrollReveal delay={0.12} yOffset={18} scaleFrom={0.98} hoverScale className="min-w-0">
          <QuantumGlassContainer
            accent="cobalt"
            tilt3D
            padding="md"
            className="flex h-full flex-col justify-between"
          >
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/45 bg-sky-100/80 text-sky-800">
                <Github className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                GitHub Profile
              </h3>
              <p className="mt-0.5 truncate font-mono text-xs font-bold text-sky-800">
                {SOCIAL_LINKS.githubHandle}
              </p>
              <p className="mt-2.5 text-xs font-medium leading-relaxed text-slate-900">
                Inspect commits across Flutter, Node.js, Python AI, and OS utilities.
              </p>
            </div>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => spatialAudio.play("click")}
              className="mt-5 inline-flex items-center justify-between rounded-xl border border-sky-500/40 bg-white/55 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-slate-950 backdrop-blur-[3px] transition-colors hover:border-slate-950 hover:bg-slate-950 hover:text-white"
            >
              <span>View Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </QuantumGlassContainer>
        </ScrollReveal>

        {/* Interactive Resume Card */}
        <ScrollReveal delay={0.16} yOffset={18} scaleFrom={0.98} hoverScale className="min-w-0">
          <QuantumGlassContainer
            accent="emerald"
            tilt3D
            padding="md"
            className="flex h-full flex-col justify-between"
          >
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/45 bg-emerald-100/80 text-emerald-800">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">
                Resume / CV
              </h3>
              <p className="mt-0.5 truncate font-mono text-xs font-bold text-emerald-800">
                Print-Ready PDF Format
              </p>
              <p className="mt-2.5 text-xs font-medium leading-relaxed text-slate-900">
                Open a clean, single-page ATS resume or export directly to PDF.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                spatialAudio.play("modal");
                synapticBridge.setResumeModalOpen(true);
              }}
              className="mt-5 inline-flex items-center justify-between rounded-xl border border-emerald-500/40 bg-white/55 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-slate-950 backdrop-blur-[3px] transition-colors hover:border-emerald-700 hover:bg-emerald-700 hover:text-white"
            >
              <span>Open Resume Sheet</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </QuantumGlassContainer>
        </ScrollReveal>
      </div>

      {/* Hiring Inquiry Form */}
      <QuantumGlassContainer accent="cyan" padding="lg">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left Info Panel */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#0D9488]">
              Send an Inquiry
            </p>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
              Ready to Contribute to Your Engineering Team
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-medium text-slate-800">
              Available for junior software, Flutter mobile, backend API, and AI
              engineering opportunities — remote globally or hybrid in Sri Lanka.
            </p>

            <div className="mt-7 space-y-3 font-mono text-xs font-medium text-slate-950">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-teal-500/40 bg-white/45 p-3.5 backdrop-blur-[3px] transition-colors hover:border-[#0D9488] hover:text-[#0F766E]"
              >
                <Mail className="h-4 w-4 shrink-0 text-teal-800" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-3 rounded-xl border border-emerald-500/40 bg-white/45 p-3.5 backdrop-blur-[3px] transition-colors hover:border-emerald-700 hover:text-emerald-900"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-emerald-800"
                  aria-hidden="true"
                />
                <span className="truncate">{SOCIAL_LINKS.whatsappDisplay}</span>
              </a>
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-sky-500/40 bg-white/45 p-3.5 text-slate-900 backdrop-blur-[3px]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-sky-800"
                  aria-hidden="true"
                />
                <span className="truncate">{PROFILE.location} · Open to Remote Roles</span>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <form onSubmit={handleSubmit} className="min-w-0 space-y-4 lg:col-span-7">
            <div>
              <span className="mb-2 block font-mono text-xs font-semibold text-slate-900">
                Inquiry Type
              </span>
              <div className="flex flex-wrap gap-1.5">
                {INQUIRY_TYPES.map((type) => {
                  const active = inquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        spatialAudio.play("click");
                        setInquiryType(type);
                      }}
                      className={`max-w-full rounded-lg border px-2.5 sm:px-3 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium whitespace-nowrap transition-colors ${
                        active
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-900/15 bg-white/40 text-slate-800 backdrop-blur-[3px] hover:text-slate-950"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-semibold text-slate-900"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => {
                    setDispatchReceipt(null);
                    setName(e.target.value);
                  }}
                  placeholder="Hiring manager or teammate name"
                  className="w-full rounded-xl border border-teal-500/40 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder-slate-600 backdrop-blur-[3px] focus:border-[#0D9488] focus:bg-white/85 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-semibold text-slate-900"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setDispatchReceipt(null);
                    setEmail(e.target.value);
                  }}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-teal-500/40 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder-slate-600 backdrop-blur-[3px] focus:border-[#0D9488] focus:bg-white/85 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-xs font-semibold text-slate-900"
              >
                Role / Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                minLength={3}
                value={subject}
                onChange={(e) => {
                  setDispatchReceipt(null);
                  setSubject(e.target.value);
                }}
                placeholder="Junior Flutter / Full-Stack Engineer Interview"
                className="w-full rounded-xl border border-teal-500/40 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder-slate-600 backdrop-blur-[3px] focus:border-[#0D9488] focus:bg-white/85 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs font-semibold text-slate-900"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                minLength={10}
                value={message}
                onChange={(e) => {
                  setDispatchReceipt(null);
                  setMessage(e.target.value);
                }}
                placeholder="Share role details, interview availability, or project scope..."
                className="w-full rounded-xl border border-teal-500/40 bg-white/60 px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder-slate-600 backdrop-blur-[3px] focus:border-[#0D9488] focus:bg-white/85 focus:outline-none"
              />
            </div>

            {dispatchReceipt && (
              <div
                role="status"
                className="space-y-3 rounded-xl border border-emerald-600/30 bg-emerald-50 p-4 text-xs text-emerald-900"
              >
                <div className="flex items-center gap-2 font-semibold text-emerald-800">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Inquiry ready for {PROFILE.shortName} ({dispatchReceipt.subject})
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={dispatchReceipt.mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#0D9488]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>
                  <a
                    href={dispatchReceipt.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/30 bg-white px-3.5 py-2 font-mono text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDispatch}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-900/15 bg-white px-3.5 py-2 font-mono text-[11px] text-slate-800 hover:border-[#0D9488]"
                  >
                    {copiedDispatch ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>Copied Summary</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0D9488] sm:w-auto"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Prepare &amp; Send Inquiry</span>
            </button>
          </form>
        </div>
      </QuantumGlassContainer>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-900/10 pt-6 font-mono text-xs text-slate-500">
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName}
        </span>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#0D9488]"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#0D9488]"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#0D9488]"
          >
            Email
          </a>
          <button
            type="button"
            onClick={() => {
              spatialAudio.play("modal");
              synapticBridge.setResumeModalOpen(true);
            }}
            className="transition-colors hover:text-[#0D9488]"
          >
            Resume
          </button>
          <a
            href="#welcome"
            onClick={(e) => {
              e.preventDefault();
              spatialAudio.play("click");
              smoothScrollTo(0, 0);
            }}
            className="transition-colors hover:text-[#0D9488]"
          >
            Top
          </a>
        </div>
      </footer>
    </section>
  );
}
