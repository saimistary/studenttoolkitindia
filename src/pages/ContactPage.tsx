import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SeoHead } from '@/components/common/SeoHead';
import { sanitizePlainText, stripHeaderInjection } from '@/utils/security';

const CONTACT_EMAIL = 'contact@studenttoolkitindia.in';
const ALLOWED_TOPICS = [
  'Tool Feedback / Suggestion',
  'Report a Calculation Issue',
  'Request a New Student Utility',
  'General Inquiry',
] as const;

export function ContactPage() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState<string>(ALLOWED_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  const safeTopic = ALLOWED_TOPICS.includes(
    subject as (typeof ALLOWED_TOPICS)[number]
  )
    ? subject
    : ALLOWED_TOPICS[0];
  const safeName = stripHeaderInjection(name, 100);
  const safeMessage = sanitizePlainText(message, 2000, true);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[Student Toolkit India] ${stripHeaderInjection(safeTopic, 100)}`
  )}&body=${encodeURIComponent(
    `${safeName ? `Name: ${safeName}\n\n` : ''}${safeMessage}`
  )}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <SeoHead
        title="Contact Us — Student Toolkit India"
        description="Reach out to Student Toolkit India for bug reports, tool suggestions, or academic calculator feedback."
        path="/contact"
      />

      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="grid gap-6 md:grid-cols-5">
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-2">
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            Contact Us
          </h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Have a suggestion for a new student calculator, found a bug, or want
            to report a board guide improvement? Send us an email anytime.
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Mail className="h-4 w-4 text-blue-600" />
              Direct Email
            </div>
            <div className="mt-1 break-all font-mono text-sm font-semibold text-slate-900">
              {CONTACT_EMAIL}
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email Address
                </>
              )}
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:col-span-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Compose Message in Your Email App
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            We do not collect emails on a server. Clicking below opens your
            device’s email app with your draft ready.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Your Name (Optional)
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Topic
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm"
              >
                <option>Tool Feedback / Suggestion</option>
                <option>Report a Calculation Issue</option>
                <option>Request a New Student Utility</option>
                <option>General Inquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-msg"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your feedback or suggestion..."
                className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm"
              />
            </div>

            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Send className="h-4 w-4" />
              Open in Email Client
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
