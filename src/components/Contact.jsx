import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { site, isEmailConfigured } from '../data/site.js';
import SocialIcon from './SocialIcon.jsx';

const empty = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [sending, setSending] = useState(false);
  const configured = isEmailConfigured();

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();

    // Never pretend to send. Without EmailJS configuration, say so clearly.
    if (!configured) {
      setStatus({
        type: 'info',
        text: 'The contact form is not connected yet. Please reach out through LinkedIn or X in the meantime.',
      });
      return;
    }

    setSending(true);
    setStatus({ type: 'idle', text: '' });
    try {
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        site.emailjs.serviceId,
        site.emailjs.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: site.emailjs.publicKey }
      );
      setStatus({ type: 'success', text: 'Thank you. Your message has been sent.' });
      setForm(empty);
    } catch {
      setStatus({
        type: 'error',
        text: 'Something went wrong and your message was not sent. Please try again or use social links.',
      });
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-mint/15 bg-background/60 px-4 py-3 text-text-primary placeholder:text-text-secondary/50 transition-colors focus:border-mint focus:outline-none';

  return (
    <section id="contact" className="relative border-t border-mint/10 py-24 sm:py-32">
      <div className="section-shell grid gap-16 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <p className="eyebrow mb-6">Contact</p>
          <h2 className="section-title">
            Let&apos;s create something <em className="italic text-mint">meaningful.</em>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-text-secondary">
            Have a project, an opportunity or a question? Send a message and I will get back to you.
          </p>

          {site.email && (
            <a href={`mailto:${site.email}`} className="mt-8 inline-flex items-center gap-2 text-mint hover:underline">
              <Mail size={16} aria-hidden="true" /> {site.email}
            </a>
          )}

          <ul className="mt-10 flex items-center gap-3" aria-label="Social profiles">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-mint/15 text-text-secondary transition-all hover:-translate-y-0.5 hover:border-mint hover:text-mint"
                >
                  <SocialIcon label={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.form
          onSubmit={submit}
          noValidate={false}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="card grid gap-5 p-6 sm:p-10 lg:col-span-7"
          aria-describedby="contact-status"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-text-secondary">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={update} className={inputClass} />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-text-secondary">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update} className={inputClass} />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="mb-2 block text-sm text-text-secondary">Subject</label>
            <input id="subject" name="subject" type="text" required value={form.subject} onChange={update} className={inputClass} />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-text-secondary">Message</label>
            <textarea id="message" name="message" rows={6} required value={form.message} onChange={update} className={`${inputClass} resize-y`} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">
              <Send size={15} aria-hidden="true" />
              {sending ? 'Sending…' : 'Send message'}
            </button>
            <div id="contact-status" role="status" aria-live="polite" className="text-sm">
              {status.type === 'success' && (
                <span className="flex items-center gap-2 text-mint"><CheckCircle2 size={16} aria-hidden="true" />{status.text}</span>
              )}
              {status.type === 'error' && (
                <span className="flex items-center gap-2 text-red-300"><AlertCircle size={16} aria-hidden="true" />{status.text}</span>
              )}
              {status.type === 'info' && (
                <span className="flex items-center gap-2 text-gold"><Info size={16} aria-hidden="true" />{status.text}</span>
              )}
              {!configured && status.type === 'idle' && (
                <span className="text-xs text-text-secondary">Form setup pending: see README to connect EmailJS.</span>
              )}
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
