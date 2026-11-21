import Image from 'next/image';
import Link from 'next/link';
import { projects, personalInfo, allTech } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import Typewriter from '@/components/Typewriter';
import Reveal from '@/components/Reveal';
import { GithubIcon, LinkedinIcon, MailIcon } from '@/components/Icons';

const roles = ['Android Developer', 'Frontend con React', 'Backend con Spring Boot', 'futura Cloud Engineer'];

const orbit = [
  { label: 'Kotlin', pos: 'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2' },
  { label: 'React', pos: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' },
  { label: 'Go', pos: 'left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2' },
  { label: 'AWS', pos: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2' },
];

const stats = [
  { value: `${projects.length}+`, label: 'Proyectos publicados' },
  { value: '4', label: 'Stacks dominados' },
  { value: '5°', label: 'Ciclo en Tecsup' },
  { value: '100', label: 'Lighthouse SEO' },
];

function PeruFlag() {
  return (
    <span className="inline-flex h-3.5 w-5 overflow-hidden rounded-[3px] ring-1 ring-white/20">
      <span className="w-1/3 bg-[#d91023]" />
      <span className="w-1/3 bg-white" />
      <span className="w-1/3 bg-[#d91023]" />
    </span>
  );
}

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const half = Math.ceil(allTech.length / 2);

  return (
    <div className="relative">
      {/* ================= HERO ================= */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 pt-16 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[1.15fr_1fr]">
        {/* Texto gigante de fondo */}
        <span
          aria-hidden
          className="text-outline pointer-events-none absolute -left-10 top-1/2 -z-10 -translate-y-1/2 select-none whitespace-nowrap text-[22vw] font-bold leading-none tracking-tighter lg:text-[15rem]"
        >
          DEV
        </span>

        <div>
          <div className="mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-1.5 text-sm text-lime">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            {personalInfo.availability}
          </div>

          <p className="animate-fade-up font-mono text-base text-zinc-400 [animation-delay:80ms]">
            {'<hola mundo />'} soy
          </p>
          <h1 className="mt-2 animate-fade-up text-6xl font-bold leading-[0.95] tracking-tighter text-white [animation-delay:150ms] md:text-8xl">
            Sarai
            <br />
            <span className="relative inline-block">
              <span className="text-gradient">Soto</span>
              <span className="text-pink">.</span>
              <svg
                aria-hidden
                viewBox="0 0 300 20"
                className="absolute -bottom-3 left-0 h-4 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 14 C 60 2, 120 2, 180 10 S 270 18, 298 6"
                  fill="none"
                  stroke="url(#underline)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="underline" x1="0" x2="1">
                    <stop offset="0" stopColor="#ff4fd8" />
                    <stop offset="0.5" stopColor="#8b5cf6" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          <p className="mt-10 h-8 animate-fade-up font-mono text-xl text-cyan [animation-delay:250ms] md:text-2xl">
            <span className="text-zinc-500">&gt; </span>
            <Typewriter words={roles} />
          </p>

          <p className="mt-5 max-w-xl animate-fade-up text-lg leading-relaxed text-zinc-400 [animation-delay:350ms]">
            {personalInfo.tagline} Estudio en <span className="text-white">Tecsup</span> como becaria{' '}
            <span className="text-white">PRONABEC</span> y convierto ideas en apps reales: móviles,
            web y backends listos para la nube.
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-4 [animation-delay:450ms]">
            <Link
              href="/projects"
              className="group relative overflow-hidden rounded-2xl bg-linear-to-r from-pink via-violet to-cyan px-8 py-4 font-semibold text-white shadow-[0_15px_50px_-10px_rgba(255,79,216,0.7)] transition hover:scale-[1.04]"
            >
              <span className="absolute inset-y-0 left-0 w-1/3 bg-white/30 blur-md animate-shine" />
              <span className="relative">
                Ver Proyectos <span className="inline-block transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
            <Link
              href="/contact"
              className="glass rounded-2xl px-8 py-4 font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              Hablemos
            </Link>
          </div>

          <div className="mt-10 flex animate-fade-up items-center gap-5 [animation-delay:550ms]">
            <div className="h-px w-12 bg-linear-to-r from-transparent to-zinc-600" />
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-zinc-500 transition hover:-translate-y-0.5 hover:text-white">
              <GithubIcon />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-zinc-500 transition hover:-translate-y-0.5 hover:text-white">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email" className="text-zinc-500 transition hover:-translate-y-0.5 hover:text-white">
              <MailIcon />
            </a>
          </div>
        </div>

        {/* Foto con anillo y órbita de tecnologías */}
        <div className="relative mx-auto w-full max-w-[19rem] animate-fade-up [animation-delay:250ms] sm:max-w-sm">
          <div className="relative aspect-square">
            {/* Órbita */}
            <div className="absolute -inset-12 rounded-full border border-dashed border-white/10 animate-orbit">
              {orbit.map((item) => (
                <span key={item.label} className={`absolute ${item.pos}`}>
                  <span className="block rounded-full border border-white/15 bg-ink-900/80 px-3 py-1.5 font-mono text-xs text-white shadow-lg backdrop-blur animate-orbit-reverse">
                    {item.label}
                  </span>
                </span>
              ))}
            </div>

            {/* Anillo de color */}
            <div className="absolute -inset-4 rounded-full bg-[conic-gradient(from_0deg,#ff4fd8,#8b5cf6,#22d3ee,#a3e635,#ff4fd8)] opacity-80 blur-2xl animate-spin-slow" />
            <div className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#ff4fd8,#8b5cf6,#22d3ee,#a3e635,#ff4fd8)] animate-spin-slow" />
            <div className="absolute -inset-0.5 rounded-full bg-ink-950" />
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
                src={personalInfo.avatar}
                alt={`Foto de ${personalInfo.fullName}`}
                fill
                priority
                className="object-cover transition duration-700 hover:scale-110"
                sizes="(max-width: 768px) 80vw, 384px"
              />
            </div>
          </div>

          {/* Tarjeta: ubicación */}
          <div className="glass absolute -right-4 bottom-6 z-10 flex items-center gap-2 rounded-2xl bg-ink-900/70 px-4 py-2.5 shadow-2xl animate-float md:-right-16">
            <PeruFlag />
            <span className="font-mono text-xs text-zinc-200">{personalInfo.location}</span>
          </div>

          {/* Tarjeta: terminal */}
          <div className="glass absolute -bottom-24 -left-2 z-10 w-56 rounded-2xl bg-ink-900/70 p-4 font-mono text-[11px] shadow-2xl animate-float [animation-delay:-3s] md:-left-24">
            <div className="mb-2 flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]" />
            </div>
            <p className="text-zinc-500">
              $ <span className="text-white">git push origin main</span>
            </p>
            <p className="text-lime">✓ deployed to production</p>
            <p className="text-zinc-500">
              $ <span className="text-white">status</span>{' '}
              <span className="text-cyan">building</span>
              <span className="ml-1 inline-block h-2.5 w-1.5 translate-y-0.5 bg-cyan animate-blink" />
            </p>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600">scroll</span>
          <span className="h-10 w-px animate-pulse bg-linear-to-b from-violet to-transparent" />
        </div>
      </section>

      {/* ================= STATS ================= */}
      <Reveal className="mx-auto max-w-6xl px-6">
        <section className="relative grid grid-cols-2 overflow-hidden rounded-3xl border-gradient md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`px-4 py-8 text-center ${i > 0 ? 'md:border-l md:border-white/5' : ''} ${i % 2 === 1 ? 'border-l border-white/5 md:border-l' : ''} ${i > 1 ? 'border-t border-white/5 md:border-t-0' : ''}`}
            >
              <p className="text-gradient text-4xl font-bold md:text-5xl">{stat.value}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </section>
      </Reveal>

      {/* ================= LO QUE HAGO (BENTO) ================= */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <p className="font-mono text-sm text-pink">{'// lo que hago'}</p>
          <h2 className="mt-2 max-w-2xl text-4xl font-bold text-white md:text-5xl">
            De la idea al <span className="text-gradient">deploy</span>, en cualquier pantalla.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {/* Mobile */}
          <Reveal className="md:col-span-2">
            <div className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition hover:border-pink/40">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink/20 blur-[80px] transition group-hover:bg-pink/30" />
              <div className="relative grid items-center gap-8 sm:grid-cols-[1fr_auto]">
                <div>
                  <span className="text-3xl">📱</span>
                  <h3 className="mt-4 text-2xl font-bold text-white">Apps Android nativas</h3>
                  <p className="mt-3 text-zinc-400">
                    Kotlin + Jetpack Compose con arquitectura MVVM, Room para trabajar offline y Retrofit
                    para consumir APIs.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {['Kotlin', 'Compose', 'Room', 'MVVM'].map((t) => (
                      <span key={t} className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">{t}</span>
                    ))}
                  </div>
                </div>
                {/* Mini celular */}
                <div className="mx-auto h-56 w-28 rotate-6 rounded-[1.6rem] border-4 border-zinc-700 bg-ink-950 p-2 shadow-2xl transition duration-500 group-hover:rotate-0">
                  <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-zinc-700" />
                  <div className="space-y-2">
                    <div className="h-14 rounded-lg bg-linear-to-br from-pink to-violet" />
                    <div className="h-3 w-3/4 rounded bg-white/15" />
                    <div className="h-3 w-1/2 rounded bg-white/10" />
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <div className="h-10 rounded-md bg-white/10" />
                      <div className="h-10 rounded-md bg-cyan/30" />
                      <div className="h-10 rounded-md bg-violet/30" />
                      <div className="h-10 rounded-md bg-white/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Web */}
          <Reveal delay={100}>
            <div className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition hover:border-cyan/40">
              <div className="absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-cyan/20 blur-[70px]" />
              <div className="relative">
                <span className="text-3xl">🎨</span>
                <h3 className="mt-4 text-2xl font-bold text-white">Web moderna</h3>
                <p className="mt-3 text-zinc-400">React, Next.js y Tailwind con foco en rendimiento y SEO.</p>
                <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-ink-950/80">
                  <div className="flex gap-1 border-b border-white/10 px-3 py-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                  </div>
                  <div className="flex items-end gap-1.5 p-3">
                    {[40, 70, 55, 90, 65, 100].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-linear-to-t from-violet to-cyan transition-all duration-500 group-hover:opacity-100"
                        style={{ height: `${h * 0.6}px`, opacity: 0.4 + i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Backend */}
          <Reveal delay={100}>
            <div className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition hover:border-lime/40">
              <span className="text-3xl">⚙️</span>
              <h3 className="mt-4 text-2xl font-bold text-white">Backends sólidos</h3>
              <p className="mt-3 text-zinc-400">APIs REST, microservicios y auth con JWT.</p>
              <pre className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-ink-950/80 p-4 font-mono text-[11px] leading-relaxed">
                <span className="text-pink">@GetMapping</span>
                <span className="text-zinc-400">(&quot;/citas&quot;)</span>
                {'\n'}
                <span className="text-violet">public</span> <span className="text-cyan">List</span>
                <span className="text-zinc-400">&lt;Cita&gt;</span> <span className="text-white">listar</span>
                <span className="text-zinc-400">() {'{'}</span>
                {'\n'}
                {'  '}
                <span className="text-violet">return</span> <span className="text-white">service</span>
                <span className="text-zinc-400">.findAll();</span>
                {'\n'}
                <span className="text-zinc-400">{'}'}</span>
              </pre>
            </div>
          </Reveal>

          {/* Cloud */}
          <Reveal delay={200} className="md:col-span-2">
            <div className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition hover:border-violet/40">
              <div className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-violet/25 blur-[80px]" />
              <div className="relative">
                <span className="text-3xl">🚀</span>
                <h3 className="mt-4 text-2xl font-bold text-white">Cloud & DevOps</h3>
                <p className="mt-3 max-w-lg text-zinc-400">
                  Despliegues en AWS, Render y Vercel, contenedores con Docker y pipelines de CI/CD. Hoy
                  sumando Go y Kubernetes.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
                  {['commit', 'build', 'test', 'deploy'].map((step, i) => (
                    <div key={step} className="flex items-center gap-3">
                      <span className="flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 text-lime">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" style={{ animationDelay: `${i * 300}ms` }} />
                        {step}
                      </span>
                      {i < 3 && <span className="text-zinc-600">→</span>}
                    </div>
                  ))}
                  <span className="ml-2 text-zinc-500">✓ 0 errores</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= PROYECTOS DESTACADOS ================= */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-sm text-pink">{'// trabajo seleccionado'}</p>
              <h2 className="mt-2 text-4xl font-bold text-white md:text-5xl">Proyectos Destacados</h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              ver los {projects.length} proyectos
              <span className="transition group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* ================= STACK (DOBLE MARQUEE) ================= */}
      <section className="space-y-4 overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-4">
          {[...allTech.slice(0, half), ...allTech.slice(0, half)].map((tech, i) => (
            <span key={`a-${tech}-${i}`} className="glass whitespace-nowrap rounded-full px-6 py-3 font-mono text-sm text-zinc-300">
              <span className="mr-2 text-pink">◆</span>
              {tech}
            </span>
          ))}
        </div>
        <div className="flex w-max animate-marquee-reverse gap-4">
          {[...allTech.slice(half), ...allTech.slice(half)].map((tech, i) => (
            <span key={`b-${tech}-${i}`} className="glass whitespace-nowrap rounded-full px-6 py-3 font-mono text-sm text-zinc-300">
              <span className="mr-2 text-cyan">◆</span>
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border-gradient px-8 py-16 text-center md:px-16 md:py-24">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-pink/30 blur-[110px]" />
            <div className="absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-cyan/20 blur-[110px]" />
            <p className="relative font-mono text-sm text-cyan">{'// siguiente paso'}</p>
            <h2 className="relative mt-4 text-5xl font-bold tracking-tight text-white md:text-7xl">
              ¿Construimos algo
              <br />
              <span className="text-gradient">juntos</span>?
            </h2>
            <p className="relative mx-auto mt-6 max-w-xl text-lg text-zinc-400">
              Busco prácticas, proyectos freelance y equipos donde aprender y aportar. Escríbeme y te
              respondo pronto.
            </p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-2xl bg-white px-8 py-4 font-semibold text-ink-950 transition hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]"
              >
                Contáctame ✦
              </Link>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex items-center gap-2 rounded-2xl px-8 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                <LinkedinIcon /> LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}