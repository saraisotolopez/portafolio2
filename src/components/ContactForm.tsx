'use client';

import { useState } from 'react';
import { personalInfo } from '@/lib/data';

const subjects = ['Prácticas', 'Proyecto freelance', 'Colaboración', 'Otro'];

export default function ContactForm() {
  const [subject, setSubject] = useState(subjects[0]);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    const body = `Hola Sarai,\n\n${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portafolio] ${subject} - ${name}`
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
    e.currentTarget.reset();
  }

  const inputClass =
    'w-full rounded-2xl border border-white/10 bg-ink-950/60 px-5 py-3.5 text-white placeholder:text-zinc-600 outline-none transition focus:border-violet focus:ring-4 focus:ring-violet/20';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <p className="mb-3 text-sm font-medium text-zinc-300">¿De qué quieres hablar?</p>
        <div className="flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                subject === s
                  ? 'bg-linear-to-r from-pink via-violet to-cyan text-white'
                  : 'border border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Nombre</span>
          <input name="name" required placeholder="Tu nombre" className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-zinc-300">Email</span>
          <input name="email" type="email" required placeholder="tu@correo.com" className={inputClass} />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-zinc-300">Mensaje</span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Cuéntame sobre tu idea, proyecto u oportunidad..."
          className={`${inputClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        className="group w-full rounded-2xl bg-linear-to-r from-pink via-violet to-cyan px-6 py-4 font-semibold text-white shadow-[0_15px_40px_-10px_rgba(139,92,246,0.7)] transition hover:scale-[1.01]"
      >
        Enviar mensaje <span className="inline-block transition group-hover:translate-x-1">→</span>
      </button>

      {sent && (
        <p className="animate-fade-up rounded-2xl border border-lime/30 bg-lime/10 p-4 text-center text-sm text-lime">
          ✓ Se abrió tu app de correo con el mensaje listo. ¡Gracias por escribir!
        </p>
      )}
    </form>
  );
}