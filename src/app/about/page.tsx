import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { personalInfo, skillGroups } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre Mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title} en Lima, Perú: formación, stack y objetivos.`,
  alternates: {
    canonical: '/about',
  },
};

const timeline = [
  {
    period: '2024 — Actualidad',
    title: 'Desarrollo de Software · Tecsup',
    text: 'Formación en desarrollo móvil, web, microservicios, testing y cloud, con laboratorios prácticos cada semana.',
  },
  {
    period: 'Beca',
    title: 'Becaria PRONABEC',
    text: 'Seleccionada por el Programa Nacional de Becas para estudiar mi carrera técnica.',
  },
  {
    period: 'Ahora',
    title: 'Go · Cloud · DevOps',
    text: 'Enfocada en backend con Go, Docker, Kubernetes y AWS, con la meta de trabajar en remoto para equipos internacionales.',
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="animate-fade-up font-mono text-sm text-pink">{'// cat sobre-mi.md'}</p>
      <h1 className="mt-3 animate-fade-up text-5xl font-bold tracking-tight text-white md:text-7xl">
        Sobre <span className="text-gradient">Mí</span>
      </h1>

      <div className="mt-16 grid gap-14 md:grid-cols-[0.9fr_1.4fr]">
        {/* Foto con lazy loading */}
        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="relative rounded-[2rem] bg-linear-to-br from-pink via-violet to-cyan p-[2px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-2px)]">
              <Image
                src={personalInfo.avatar}
                alt={`Foto de ${personalInfo.fullName}`}
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          <div className="glass mt-5 rounded-2xl p-5 font-mono text-sm">
            <p><span className="text-zinc-500">nombre:</span> <span className="text-white">{personalInfo.fullName}</span></p>
            <p><span className="text-zinc-500">base:</span> <span className="text-white">{personalInfo.location}</span></p>
            <p><span className="text-zinc-500">estado:</span> <span className="text-lime">abierta a oportunidades</span></p>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:250ms]">
          <h2 className="text-3xl font-bold text-white">
            ¡Hola! Soy {personalInfo.name} 👋
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-400">
            <p>
              Soy estudiante de <span className="text-white">Desarrollo de Software en Tecsup</span> y
              becaria <span className="text-white">PRONABEC</span>. Me gusta construir cosas que
              funcionan de verdad, desde una app Android hasta un backend desplegado en la nube.
            </p>
            <p>
              He trabajado con <span className="text-white">Kotlin y Jetpack Compose</span> en móvil,{' '}
              <span className="text-white">React y Next.js</span> en web, y{' '}
              <span className="text-white">Spring Boot</span> con microservicios en el backend,
              siempre cuidando la calidad con testing y buenas prácticas.
            </p>
            <p>
              Hoy me estoy especializando en <span className="text-white">Go, Cloud y DevOps</span>.
              Mi meta es sumarme a un equipo remoto internacional donde pueda aprender rápido y
              aportar desde el primer día.
            </p>
          </div>

          {/* Timeline */}
          <div className="mt-12 space-y-6 border-l border-white/10 pl-8">
            {timeline.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink-950 bg-linear-to-br from-pink to-cyan" />
                <p className="font-mono text-xs uppercase tracking-widest text-cyan">{item.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Section con lazy loading implícito */}
      <section className="mt-28">
        <p className="font-mono text-sm text-pink">{'// stack.json'}</p>
        <h2 className="mt-2 text-4xl font-bold text-white">Habilidades Técnicas</h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              className="glass group animate-fade-up rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:border-violet/50"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-2xl transition group-hover:scale-110">
                {group.icon}
              </div>
              <h3 className="mb-4 text-lg font-bold text-white">{group.title}</h3>
              <ul className="space-y-2">
                {group.items.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 font-mono text-sm text-zinc-400">
                    <span className="h-1 w-1 rounded-full bg-cyan" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-20 text-center">
        <Link
          href="/contact"
          className="inline-block rounded-2xl bg-linear-to-r from-pink via-violet to-cyan px-8 py-4 font-semibold text-white transition hover:scale-105"
        >
          Trabajemos juntos →
        </Link>
      </div>
    </div>
  );
}