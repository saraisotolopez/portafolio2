'use client';

import { useState } from 'react';
import { personalInfo } from '@/lib/data';
import { Lang, t } from '@/lib/i18n';
import { ArrowRightIcon, CheckIcon } from '@/components/Icons';

export default function ContactForm({ lang }: { lang: Lang }) {
  const d = t(lang).form;
  const [subject, setSubject] = useState(d.subjects[0]);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    const body = `${d.greeting}\n\n${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portafolio] ${subject} - ${name}`
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
    e.currentTarget.reset();
  }

  // Campos con línea inferior y etiqueta que sube al escribir
  const field =
    'peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-6 text-lg text-ink outline-none transition-colors placeholder:text-transparent focus:border-accent';
  const label =
    'pointer-events-none absolute left-0 top-6 text-lg text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs';

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <fieldset>
        <legend className="eyebrow mb-4">{d.subjectQ}</legend>
        <div className="flex flex-wrap gap-2">
          {d.subjects.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              aria-pressed={subject === s}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                subject === s ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" required placeholder={d.namePh} className={field} />
          <label htmlFor="cf-name" className={label}>
            {d.name}
          </label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" required placeholder={d.emailPh} className={field} />
          <label htmlFor="cf-email" className={label}>
            {d.email}
          </label>
        </div>
      </div>

      <div className="relative">
        <textarea id="cf-msg" name="message" required rows={4} placeholder={d.messagePh} className={`${field} resize-none`} />
        <label htmlFor="cf-msg" className={label}>
          {d.message}
        </label>
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-between gap-4 rounded-full bg-ink py-1.5 pl-6 pr-1.5 font-medium text-bg transition hover:bg-ink/90 sm:w-auto"
      >
        {d.send}
        <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-accent text-white">
          <span className="transition duration-300 group-hover:translate-x-[180%]">
            <ArrowRightIcon />
          </span>
          <span className="absolute -translate-x-[180%] transition duration-300 group-hover:translate-x-0">
            <ArrowRightIcon />
          </span>
        </span>
      </button>

      {sent && (
        <p className="flex items-center gap-2 rounded-2xl bg-accent-soft p-4 text-sm text-ink animate-pop">
          <CheckIcon className="h-4 w-4 text-accent" /> {d.sent}
        </p>
      )}
    </form>
  );
}
