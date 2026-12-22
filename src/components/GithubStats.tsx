'use client';

import { useEffect, useState } from 'react';
import { githubUser, personalInfo, projects } from '@/lib/data';
import { Lang, t } from '@/lib/i18n';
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
  JavaScript: '#e3c214',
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
const colorOf = (name: string) => langColors[name] ?? '#9c968b';

const CACHE_KEY = `gh-stats-v3-${githubUser}`;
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
    recent: repos.slice(0, 5),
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
  const [hoverLang, setHoverLang] = useState<string | null>(null);

  useEffect(() => {
    loadStats().then(setStats).catch(() => setFailed(true));
  }, []);

  const topLangs = stats?.languages.slice(0, 6) ?? [];
  const totalTop = topLangs.reduce((s, l) => s + l.count, 0) || 1;

  if (failed) {
    return (
      <div className="card p-8 text-center text-muted">
        {d.error}{' '}
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-accent underline">
          {d.seeProfile}
        </a>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="grid gap-4 md:grid-cols-4" aria-busy="true" aria-label={d.loading}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card h-32 animate-pulse" />
        ))}
        <div className="card h-72 animate-pulse md:col-span-4" />
      </div>
    );
  }

  const tiles = [
    { value: String(stats.publicRepos), label: d.repos },
    { value: String(stats.languages.length), label: d.languages },
    { value: timeAgo(stats.lastPush, lang), label: d.lastPush },
    { value: String(stats.since), label: d.since },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="card flex flex-col justify-between p-6">
            <p className="eyebrow">{tile.label}</p>
            <p className="display mt-6 text-4xl first-letter:uppercase md:text-5xl">{tile.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr]">
        {/* Lenguajes */}
        <div className="card flex flex-col p-7">
          <p className="text-lg font-semibold">{d.langTitle}</p>
          <p className="font-mono text-xs text-muted">{d.langNote}</p>
          <div className="mt-6 flex h-4 gap-1">
            {topLangs.map((l) => (
              <span
                key={l.name}
                onPointerEnter={() => setHoverLang(l.name)}
                onPointerLeave={() => setHoverLang(null)}
                title={`${l.name}: ${l.count}`}
                className="h-full rounded-full transition-opacity duration-300"
                style={{
                  width: `${(l.count / totalTop) * 100}%`,
                  background: colorOf(l.name),
                  opacity: hoverLang && hoverLang !== l.name ? 0.25 : 1,
                }}
              />
            ))}
          </div>
          <ul className="mt-6 space-y-1">
            {topLangs.map((l) => (
              <li
                key={l.name}
                onPointerEnter={() => setHoverLang(l.name)}
                onPointerLeave={() => setHoverLang(null)}
                className={`flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm transition ${
                  hoverLang === l.name ? 'bg-soft' : ''
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorOf(l.name) }} />
                <span>{l.name}</span>
                <span className="ml-auto font-mono text-xs text-muted">{Math.round((l.count / totalTop) * 100)}%</span>
              </li>
            ))}
          </ul>
          <div className="min-h-6 grow" />
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl bg-ink px-5 py-3.5 text-sm font-medium text-bg"
          >
            <span className="flex min-w-0 items-center gap-2">
              <GithubIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{d.seeProfile}</span>
              <span className="hidden truncate font-mono text-xs opacity-60 xl:inline">@{githubUser}</span>
            </span>
            <ArrowIcon className="h-4 w-4 shrink-0 transition group-hover:rotate-45" />
          </a>
        </div>

        {/* Repos recientes */}
        <div className="card p-7">
          <p className="text-lg font-semibold">{d.recent}</p>
          <ul className="mt-4">
            {stats.recent.map((r) => (
              <li key={r.name} className="border-b border-line last:border-b-0">
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="truncate font-mono text-sm font-medium transition group-hover:text-accent">
                        {r.name}
                      </span>
                      {r.language && (
                        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-muted">
                          <span className="h-2 w-2 rounded-full" style={{ background: colorOf(r.language) }} />
                          {r.language}
                        </span>
                      )}
                    </span>
                    {describe(r, lang) && (
                      <span className="mt-1 block truncate text-sm text-muted">{describe(r, lang)}</span>
                    )}
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="hidden font-mono text-[11px] text-muted sm:inline">
                      {d.updated} {timeAgo(r.pushed_at, lang)}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** Versión compacta para la tarjeta de Contacto: repos, último push y barra de lenguajes. */
export function GithubMini({ lang }: { lang: Lang }) {
  const d = t(lang).github;
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadStats().then(setStats).catch(() => setFailed(true));
  }, []);

  if (failed) return null;
  if (!stats) return <span className="mt-6 block h-[4.5rem] animate-pulse rounded-2xl bg-soft" aria-busy="true" />;

  const top = stats.languages.slice(0, 5);
  const total = top.reduce((s, l) => s + l.count, 0) || 1;

  return (
    <span className="mt-6 block">
      <span className="flex items-end justify-between gap-4">
        <span>
          <span className="display block text-4xl">{stats.publicRepos}</span>
          <span className="eyebrow mt-1 block">{d.repos}</span>
        </span>
        <span className="text-right">
          <span className="block text-sm font-medium first-letter:uppercase">{timeAgo(stats.lastPush, lang)}</span>
          <span className="eyebrow mt-1 block">{d.lastPush}</span>
        </span>
      </span>
      <span className="mt-4 flex h-2 gap-0.5 overflow-hidden rounded-full">
        {top.map((l) => (
          <span key={l.name} className="h-full" style={{ width: `${(l.count / total) * 100}%`, background: colorOf(l.name) }} />
        ))}
      </span>
      <span className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
        {top.slice(0, 4).map((l) => (
          <span key={l.name} className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: colorOf(l.name) }} />
            {l.name}
          </span>
        ))}
      </span>
    </span>
  );
}
