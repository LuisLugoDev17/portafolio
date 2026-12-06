import React from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import type { FeaturedProject, SkillItem, SkillLevel } from '../types/portfolio';

interface WidgetsSidebarProps {
  skills: SkillItem[];
  featuredProjects: FeaturedProject[];
  onSelectFeatured: (postId: string) => void;
}

const LEVEL_BARS: Record<SkillLevel, number> = {
  'Nivel alto': 3,
  'Nivel medio': 2,
  'Nivel bajo': 1,
};

const LEVEL_TEXT_CLASS: Record<SkillLevel, string> = {
  'Nivel alto': 'text-[#1DB954]',
  'Nivel medio': 'text-white',
  'Nivel bajo': 'text-[#B3B3B3]',
};

/**
 * Columna derecha (Widgets):
 * Panel de habilidades con diseño de tarjetas compactas, indicador visual de 3 niveles y experiencia,
 * junto al panel de proyectos destacados.
 */
export const WidgetsSidebar: React.FC<WidgetsSidebarProps> = ({
  skills,
  featuredProjects,
  onSelectFeatured,
}) => {
  return (
    <aside
      aria-label="Habilidades y proyectos destacados"
      className="space-y-5 lg:sticky lg:top-24"
    >
      {/* Panel de Habilidades sin barra de progreso */}
      <section className="rounded-xl border border-white/6 bg-[#181818] p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold tracking-tight text-white">
            Habilidades
          </h2>
          <span className="text-xs text-[#B3B3B3]">IA & Ingeniería</span>
        </div>

        <ul className="mt-4 space-y-2.5">
          {skills.map((skill) => {
            const activeBars = LEVEL_BARS[skill.nivel];
            return (
              <li
                key={skill.nombre}
                className="flex items-center justify-between gap-3 rounded-lg bg-[#242424]/75 px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#2A2A2A]"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white sm:text-[13px]">
                    {skill.nombre}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#B3B3B3]">
                    {skill.experiencia} de práctica
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span
                    className={`whitespace-nowrap text-[11px] font-medium ${LEVEL_TEXT_CLASS[skill.nivel]}`}
                  >
                    {skill.nivel}
                  </span>

                  {/* Indicador discreto de 3 barras verticales estilo ecualizador */}
                  <span
                    aria-hidden="true"
                    className="flex items-end gap-0.5"
                  >
                    {[1, 2, 3].map((step) => {
                      const heights = ['h-2', 'h-3', 'h-4'];
                      const isLit = step <= activeBars;
                      return (
                        <span
                          key={step}
                          className={`w-1 rounded-xs transition-colors ${heights[step - 1]} ${
                            isLit ? 'bg-[#1DB954]' : 'bg-white/15'
                          }`}
                        />
                      );
                    })}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Panel de Proyectos Destacados */}
      <section
        id="widget-destacados"
        className="rounded-xl border border-white/6 bg-[#181818] p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold tracking-tight text-white">
            Proyectos Destacados
          </h2>
          <span className="text-xs text-[#B3B3B3]">Top 3</span>
        </div>

        <div className="mt-3 divide-y divide-white/6">
          {featuredProjects.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectFeatured(item.postId)}
              className="group flex w-full items-center justify-between gap-3 py-3 text-left transition-colors first:pt-2 last:pb-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="font-mono mt-0.5 text-xs font-medium tabular-nums text-[#B3B3B3] group-hover:text-[#1DB954]">
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white transition-colors group-hover:text-[#1DB954]">
                    {item.titulo}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#B3B3B3]">
                    {item.subtitulo}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs tabular-nums text-[#B3B3B3] group-hover:text-white">
                <Star className="h-3.5 w-3.5 text-[#1DB954]" />
                <span>{item.estrellas}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
};
