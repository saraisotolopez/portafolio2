import { Project } from '@/types';

const categoryIcon: Record<Project['category'], string> = {
  'Full Stack': '⚡',
  Backend: '⚙️',
  Frontend: '🎨',
  Mobile: '📱',
  Cloud: '☁️',
};

interface ProjectCoverProps {
  project: Project;
  size?: 'card' | 'hero';
}

// Portada generada con código (sin imágenes externas): gradiente + ventana tipo editor
export default function ProjectCover({ project, size = 'card' }: ProjectCoverProps) {
  const [from, to] = project.accent;
  const hero = size === 'hero';

  return (
    <div
      className={`relative w-full overflow-hidden ${hero ? 'h-72 md:h-[26rem]' : 'h-52'}`}
      style={{
        background: `radial-gradient(circle at 15% 20%, ${from}55, transparent 55%), radial-gradient(circle at 85% 80%, ${to}55, transparent 55%), #0d0b14`,
      }}
    >
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* Ventana tipo editor */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/10 bg-ink-950/80 shadow-2xl backdrop-blur transition duration-500 group-hover:-translate-y-[54%] group-hover:rotate-[-1.5deg] ${
          hero ? 'w-[80%] max-w-xl p-5' : 'w-[78%] p-3.5'
        }`}
      >
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className={`ml-2 font-mono text-zinc-500 ${hero ? 'text-xs' : 'text-[10px]'}`}>
            ~/{project.slug}
          </span>
        </div>
        <div className={`space-y-1.5 font-mono ${hero ? 'text-sm' : 'text-[11px]'}`}>
          <p>
            <span style={{ color: from }}>const</span>{' '}
            <span className="text-white">project</span>{' '}
            <span className="text-zinc-500">=</span>{' '}
            <span style={{ color: to }}>&quot;{project.title}&quot;</span>;
          </p>
          <p className="truncate">
            <span style={{ color: from }}>stack</span>
            <span className="text-zinc-500">: [</span>
            <span className="text-zinc-300">{project.technologies.slice(0, 3).join(', ')}</span>
            <span className="text-zinc-500">]</span>
          </p>
          <p>
            <span className="text-zinc-500">status:</span>{' '}
            <span className="text-lime">✓ shipped</span>
            <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-white/80 animate-blink" />
          </p>
        </div>
      </div>

      {/* Icono de categoría */}
      <div
        className={`absolute right-4 top-4 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur ${
          hero ? 'h-12 w-12 text-2xl' : 'h-9 w-9 text-base'
        }`}
      >
        {categoryIcon[project.category]}
      </div>
    </div>
  );
}