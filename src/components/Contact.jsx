import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, FileText, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/resume';
import SectionHeading from './SectionHeading';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="bg-[#efe9df]/60 py-20 sm:py-24 dark:bg-[#161b17]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              index="07"
              eyebrow="Contact"
              title="Let's build something reliable together"
              description="Available for software engineering internships, full-stack collaboration, and project discussions. Reach out directly by email or phone."
            />

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#d6cdbc] bg-[#fcfaf6] p-4 dark:border-[#2a332d] dark:bg-[#19201b]">
                <a
                  href={PROFILE.emailHref}
                  className="flex min-w-0 items-center gap-3 text-[#1c1917] transition-colors hover:text-[#1b4332] dark:text-[#f2ece1] dark:hover:text-[#74c69d]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e6eee9] text-[#1b4332] dark:bg-[#1e3328] dark:text-[#74c69d]">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#6f675e] dark:text-[#969084]">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold">{PROFILE.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#ded6c8] text-[#575049] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:text-[#b2ab9f] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#1b4332] dark:text-[#74c69d]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-[#d6cdbc] bg-[#fcfaf6] p-4 transition-colors hover:border-[#1b4332]/40 dark:border-[#2a332d] dark:bg-[#19201b] dark:hover:border-[#74c69d]/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f5e6de] text-[#b4532a] dark:bg-[#2e2018] dark:text-[#e0a672]">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#6f675e] dark:text-[#969084]">Phone</p>
                  <p className="text-sm font-semibold text-[#1c1917] tabular-nums dark:text-[#f2ece1]">
                    +91 {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-[#d6cdbc] bg-[#fcfaf6] p-4 dark:border-[#2a332d] dark:bg-[#19201b]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#efe9df] text-[#575049] dark:bg-[#222a24] dark:text-[#b2ab9f]">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#6f675e] dark:text-[#969084]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.links.linkedin || PROFILE.emailHref}
                target={PROFILE.links.linkedin ? '_blank' : undefined}
                rel={PROFILE.links.linkedin ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-lg border border-[#d6cdbc] bg-[#fcfaf6] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#f2ece1] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.links.github || PROFILE.emailHref}
                target={PROFILE.links.github ? '_blank' : undefined}
                rel={PROFILE.links.github ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-lg border border-[#d6cdbc] bg-[#fcfaf6] px-4 py-2 text-xs font-semibold text-[#1c1917] transition-colors hover:border-[#1b4332] hover:text-[#1b4332] dark:border-[#2a332d] dark:bg-[#19201b] dark:text-[#f2ece1] dark:hover:border-[#74c69d] dark:hover:text-[#74c69d]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1b4332]/30 bg-[#e6eee9] px-4 py-2 text-xs font-semibold text-[#1b4332] transition-colors hover:border-[#1b4332] dark:border-[#74c69d]/30 dark:bg-[#1e3328] dark:text-[#74c69d]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View Resume</span>
              </button>
              <a
                href={PROFILE.resume.downloadUrl}
                target="_blank"
                rel="noreferrer"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-[#b4532a]/30 bg-[#f5e6de] px-4 py-2 text-xs font-semibold text-[#943f1c] transition-colors hover:border-[#b4532a] dark:border-[#e0a672]/30 dark:bg-[#2e2018] dark:text-[#e0a672]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#d6cdbc] bg-[#fcfaf6] p-6 shadow-xs sm:p-8 dark:border-[#2a332d] dark:bg-[#19201b]"
            >
              <h3 className="font-display text-2xl font-semibold text-[#1c1917] dark:text-[#f2ece1]">
                Send a message
              </h3>
              <p className="mt-1 text-sm text-[#6f675e] dark:text-[#969084]">
                Directly addressed to {PROFILE.email}.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#3d3732] dark:text-[#d8d1c4]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full rounded-lg border border-[#d6cdbc] bg-[#f7f3ec] px-3.5 py-2.5 text-sm text-[#1c1917] outline-none transition-colors placeholder:text-[#8c8378] focus:border-[#1b4332] focus:bg-[#fcfaf6] focus:ring-2 focus:ring-[#1b4332]/15 dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#f2ece1] dark:placeholder:text-[#6f746f] dark:focus:border-[#74c69d]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#3d3732] dark:text-[#d8d1c4]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full rounded-lg border border-[#d6cdbc] bg-[#f7f3ec] px-3.5 py-2.5 text-sm text-[#1c1917] outline-none transition-colors placeholder:text-[#8c8378] focus:border-[#1b4332] focus:bg-[#fcfaf6] focus:ring-2 focus:ring-[#1b4332]/15 dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#f2ece1] dark:placeholder:text-[#6f746f] dark:focus:border-[#74c69d]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#3d3732] dark:text-[#d8d1c4]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Hi Srinithi, I'd love to discuss an internship or engineering opportunity..."
                  className="w-full resize-none rounded-lg border border-[#d6cdbc] bg-[#f7f3ec] px-3.5 py-2.5 text-sm text-[#1c1917] outline-none transition-colors placeholder:text-[#8c8378] focus:border-[#1b4332] focus:bg-[#fcfaf6] focus:ring-2 focus:ring-[#1b4332]/15 dark:border-[#2a332d] dark:bg-[#111512] dark:text-[#f2ece1] dark:placeholder:text-[#6f746f] dark:focus:border-[#74c69d]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#1b4332] px-5 py-2.5 text-sm font-semibold text-[#f7f3ec] transition-colors hover:bg-[#b4532a] dark:bg-[#74c69d] dark:text-[#111512] dark:hover:bg-[#e0a672]"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>

                {submitted && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1b4332] dark:text-[#74c69d]">
                    <Check className="h-3.5 w-3.5" />
                    Email draft opened.
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
