import axios from "axios";
import { ArrowUpRight, Copy, Download, Github, Linkedin, Loader2, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PROFILE } from "../../data/content";
import { Reveal } from "./motion";
import { downloadResume } from "./resume";

const API = import.meta.env.VITE_BACKEND_URL || "";
const EMPTY = { name: "", email: "", subject: "", message: "" };

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
};

const Field = ({ id, label, error, textarea, ...props }) => {
  const C = textarea ? "textarea" : "input";
  return (
    <label className="block">
      <span className="eyebrow text-slate-400">{label}</span>
      <C id={id} data-testid={`contact-${id}-input`} {...props}
        className={`mt-2 w-full border-b bg-transparent py-3 text-lg text-white outline-none transition-colors placeholder:text-slate-500 focus:border-[#7c9bff] ${error ? "border-rose-400" : "border-white/15"} ${textarea ? "min-h-[120px] resize-none" : ""}`} />
      {error && <span className="mt-1.5 block text-xs text-rose-300" data-testid={`contact-${id}-error`}>{error}</span>}
    </label>
  );
};

const LINKS = [
  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, id: "email" },
  { icon: Linkedin, label: "LinkedIn", value: "maaz-shaikh", href: PROFILE.linkedin, id: "linkedin" },
  { icon: Github, label: "GitHub", value: "Maaz-Ahmed-Shaikh", href: PROFILE.github, id: "github" },
  { icon: Phone, label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/-/g, "")}`, id: "phone" },
];

export const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    try {
      await axios.post(`${API}/api/contact`, form);
      toast.success("Message received", { description: "Thanks — I'll get back to you soon." });
      setForm(EMPTY);
    } catch {
      const subject = encodeURIComponent(form.subject.trim() || "Portfolio inquiry");
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      toast.success("Opening your email client", { description: `If nothing opens, write to ${PROFILE.email}.` });
      setForm(EMPTY);
    } finally {
      setSending(false);
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); toast.success("Email copied"); }
    catch { toast(PROFILE.email); }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#07090E] px-5 py-28 md:px-10 md:py-40" data-testid="contact-section">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#4f7dff]/15 blur-[140px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <Reveal><p className="eyebrow text-[#8fb0ff]">06 — Contact</p></Reveal>
        <Reveal>
          <h2 className="mt-8 font-display text-[12vw] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-white md:text-[8vw] xl:text-[7.5rem]">
            Let's build <br /><span className="font-serif-x font-normal normal-case italic text-gradient">something</span> that matters.
          </h2>
        </Reveal>
        <Reveal delay={0.1}><p className="mt-8 max-w-xl text-lg text-slate-300">Have an opportunity, an interesting project, or a great technical challenge? Let's connect.</p></Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <ul className="border-t border-white/10">
              {LINKS.map(({ icon: Icon, label, value, href, id }) => (
                <li key={id}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" data-testid={`contact-link-${id}`}
                    className="group flex items-center justify-between border-b border-white/10 py-5">
                    <span className="flex items-center gap-4">
                      <Icon size={18} className="text-[#8fb0ff]" />
                      <span><span className="block text-xs text-slate-400">{label}</span><span className="block break-all text-base text-white">{value}</span></span>
                    </span>
                    <ArrowUpRight size={18} className="shrink-0 text-slate-400 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={copy} data-testid="contact-copy-email" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white transition-colors hover:bg-white/5"><Copy size={15} />Copy email</button>
              <button onClick={downloadResume} data-testid="contact-resume-btn" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white transition-colors hover:bg-white/5"><Download size={15} />Resume</button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <form onSubmit={submit} noValidate className="rounded-[28px] border border-white/10 bg-[#0b0f18]/80 p-6 backdrop-blur-xl md:p-10" data-testid="contact-form">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="name" label="Name" placeholder="Your name" value={form.name} onChange={set("name")} error={errors.name} />
                <Field id="email" label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={set("email")} error={errors.email} />
              </div>
              <div className="mt-8"><Field id="subject" label="Subject (optional)" placeholder="Role / project" value={form.subject} onChange={set("subject")} /></div>
              <div className="mt-8"><Field id="message" label="Message" textarea placeholder="Tell me about the opportunity…" value={form.message} onChange={set("message")} error={errors.message} /></div>
              <button type="submit" disabled={sending} data-testid="contact-submit-btn"
                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#c9d6ff] disabled:opacity-70 sm:w-auto">
                {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
