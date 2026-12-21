'use client';

import { useEffect, useState } from 'react';
import { githubUser, personalInfo, projects } from '@/lib/data';
import { Lang, t } from '@/lib/i18n';
import Reveal from '@/components/Reveal';
import { ArrowIcon, GithubIcon } from '@/components/Icons';

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};

type Stats = {
  publicRepos: number;
  since: number;
  lastPush: string;
  languages: { name: string; count: number }[];
  recent: Repo[];
};

// Colores de lenguaje parecidos a los de GitHub
const langColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  Kotlin: '#A97BFF',
  Python: '#3572A5',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#663399',
  PHP: '#4F5D95',
  Swift: '#F05138',
  'C++': '#f34b7d',
  EJS: '#a91e50',
  Go: '#00ADD8',
};
const colorOf = (name: string) => langColors[name] ?? '#a1a1aa';

const CACHE_KEY = `gh-stats-v2-${githubUser}`;
const CACHE_MS = 30 * 60 * 1000;

async function loadStats(): Promise<Stats> {
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) {
    const { at, data } = JSON.parse(cached) as { at: number; data: Stats };
    if (Date.now() - at < CACHE_MS && data?.lastPush && Array.isArray(data.recent)) return data;
  }

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${githubUser}`),
    fetch(`https://api.github.com/users/${githubUser}/repos?per_page=100&sort=pushed`),
  ]);
  if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API');

  const user = (await userRes.json()) as { public_repos: number; created_at: string };
  const repos = ((await reposRes.json()) as Repo[]).filter(
    (r) => !r.fork && r.name !== githubUser && !r.name.endsWith('.github.io')
  );

  const counts = new Map<string, number>();
  for (const r of repos) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);

  const data: Stats = {
    publicRepos: user.public_repos,
    since: new Date(user.created_at).getFullYear(),
    lastPush: repos[0]?.pushed_at ?? user.created_at,
    languages: [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    recent: repos.slice(0, 6),
  };
  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  return data;
}

/** Descripción del repo; si no tiene, usa la del proyecto del portafolio que enlaza a él. */
function describe(repo: Repo, lang: Lang) {
  if (repo.description) return repo.description;
  const url = repo.html_url.toLowerCase();
  return projects.find((p) => p.githubUrl?.toLowerCase() === url)?.description[lang] ?? null;
}

function timeAgo(iso: string, lang: Lang) {
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (!Number.isFinite(days)) return '—';
  if (Math.abs(days) < 1) return rtf.format(0, 'day');
  if (Math.abs(days) < 30) return rtf.format(days, 'day');
  if (Math.abs(days) < 365) return rtf.format(Math.round(days / 30), 'month');
  return rtf.format(Math.round(days / 365), 'year');
}

export default function GithubStats({ lang }: { lang: Lang }) {
  const d = t(lang).github;
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadStats().then(setStats).catch(() => setFailed(true));
  }, []);

  const topLangs = stats?.languages.slice(0, 6) ?? [];
  const totalTop = topLangs.reduce((s, l) => s + l.count, 0) || 1;

  const tiles = stats
    ? [
        { value: stats.publicRepos, label: d.repos },
        { value: stats.languages.length, label: d.languages },
        { value: timeAgo(stats.lastPush, lang), label: d.lastPush },
        { value: stats.since, label: d.since },
      ]
    : [];

  return (
    <section className="mx-auto max-w-6xl px-6 pb-28" aria-labelledby="github-title">
      <Reveal>
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-sm text-pink">{d.tag}</p>
            <h2 id="github-title" className="mt-2 text-4xl font-bold text-white md:text-5xl">
              {d.title1} <span className="text-gradient">{d.title2}</span>
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">{d.text}</p>
          </div>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 font-mono text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" /> @{githubUser}
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
        </div>
      </Reveal>

      {failed ? (
        <div className="glass rounded-3xl p-8 text-center text-zinc-400">
          {d.error}{' '}
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline">
            {d.seeProfile} →
          </a>
        </div>
      ) : !stats ? (
        <div className="grid gap-5 md:grid-cols-4" aria-busy="true" aria-label={d.loading}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="glass h-28 animate-pulse rounded-3xl" />
          ))}
          <div className="glass h-64 animate-pulse rounded-3xl md:col-span-4" />
        </div>
      ) : (
        <div className="space-y-5">
          {/* Cifras */}
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {tiles.map((tile) => (
              <div key={tile.label} className="glass rounded-3xl p-6 text-center">
                <p className={`text-gradient font-bold ${typeof tile.value === 'string' ? 'text-2xl leading-[2.5rem] md:text-3xl' : 'text-4xl'}`}>{tile.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-zinc-500">{tile.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_1.6fr]">
            {/* Lenguajes */}
            <div className="glass flex flex-col rounded-3xl p-7">
              <h3 className="text-lg font-bold text-white">{d.langTitle}</h3>
              <p className="font-mono text-xs text-zinc-500">{d.langNote}</p>
              <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-white/5">
                {topLangs.map((l) => (
                  <span
                    key={l.name}
                    title={`${l.name}: ${l.count}`}
                    style={{ width: `${(l.count / totalTop) * 100}%`, background: colorOf(l.name) }}
                  />
                ))}
              </div>
              <ul className="mt-6 space-y-3">
                {topLangs.map((l) => (
                  <li key={l.name} className="flex items-center gap-3 font-mono text-sm">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorOf(l.name) }} />
                    <span className="text-zinc-200">{l.name}</span>
                    <span className="ml-auto text-zinc-500">{Math.round((l.count / totalTop) * 100)}%</span>
                  </li>
                ))}
              </ul>
              <div className="min-h-8 grow" />
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:scale-[1.02]"
              >
                <GithubIcon className="h-4 w-4" /> {d.seeProfile}
                <span className="transition group-hover:translate-x-1">→</span>
              </a>
            </div>

            {/* Repos recientes */}
            <div className="glass rounded-3xl p-7">
              <h3 className="text-lg font-bold text-white">{d.recent}</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {stats.recent.map((r) => (
                  <li key={r.name}>
                    <a
                      href={r.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-950/40 p-4 transition hover:-translate-y-0.5 hover:border-white/30"
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-sm font-semibold text-white">{r.name}</span>
                        <ArrowIcon className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition group-hover:rotate-45 group-hover:text-white" />
                      </span>
                      {describe(r, lang) && (
                        <span className="mt-1.5 line-clamp-2 text-xs text-zinc-400">{describe(r, lang)}</span>
                      )}
                      <span className="mt-auto flex items-center gap-3 pt-3 font-mono text-[11px] text-zinc-500">
                        {r.language && (
                          <span className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full" style={{ background: colorOf(r.language) }} />
                            {r.language}
                          </span>
                        )}
                        <span>
                          {d.updated} {timeAgo(r.pushed_at, lang)}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
