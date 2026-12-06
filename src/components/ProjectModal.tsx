import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
  Share2,
  Calendar,
  Clock,
  Briefcase,
  Check,
  Images,
} from 'lucide-react';
import type { ProjectPost } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectPost | null;
  onClose: () => void;
  onShare: (post: ProjectPost) => void;
  onSelectTech: (tech: string) => void;
}

/**
 * Modal expandida de detalle de proyecto con galería interactiva de fotos,
 * arquitectura técnica, características clave y enlaces externos.
 */
export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onShare,
  onSelectTech,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenUrls, setBrokenUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const totalImages = project.galeria.length;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && totalImages > 1) {
        setActiveIndex((prev) => (prev + 1) % totalImages);
      } else if (e.key === 'ArrowLeft' && totalImages > 1) {
        setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const markBroken = (url: string) => {
    setBrokenUrls((prev) => ({ ...prev, [url]: true }));
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Fondo oscuro con desenfoque */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/82 backdrop-blur-sm"
          />

          {/* Contenedor del modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#181818] p-5 shadow-2xl sm:p-8"
          >
            {/* Cabecera del modal */}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#B3B3B3]">
                  <span className="font-medium text-[#1DB954]">
                    {project.categoria}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.fecha}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {project.metricaDestacada}
                  </span>
                </div>

                <h2
                  id="project-modal-title"
                  className="font-display mt-2 text-xl font-bold leading-snug text-white text-balance sm:text-2xl"
                >
                  {project.titulo}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#B3B3B3]">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-[#1DB954]" />
                    {project.rol}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#1DB954]" />
                    Duración: {project.duracion}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del proyecto"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#242424] text-[#B3B3B3] transition-colors hover:bg-[#2E2E2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Galería interactiva de fotos */}
            {project.galeria.length > 0 && (
              <section aria-label="Galería de fotos del proyecto" className="mt-6">
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121212]">
                  {(() => {
                    const currentPhoto =
                      project.galeria[activeIndex] ?? project.galeria[0];
                    const isBroken = brokenUrls[currentPhoto.url];

                    return (
                      <>
                        <div className="relative aspect-video w-full overflow-hidden bg-[#242424]">
                          {!isBroken ? (
                            <motion.img
                              key={currentPhoto.url}
                              initial={{ opacity: 0.4 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.18 }}
                              src={currentPhoto.url}
                              alt={currentPhoto.alt}
                              referrerPolicy="no-referrer"
                              onError={() => markBroken(currentPhoto.url)}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#242424] to-[#121212] p-6 text-center">
                              <Images className="h-8 w-8 text-[#1DB954]" />
                              <p className="text-sm font-medium text-white">
                                {currentPhoto.caption}
                              </p>
                            </div>
                          )}

                          {/* Controles anterior / siguiente */}
                          {project.galeria.length > 1 && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveIndex(
                                    (prev) =>
                                      (prev - 1 + project.galeria.length) %
                                      project.galeria.length,
                                  )
                                }
                                aria-label="Foto anterior"
                                className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-all hover:bg-[#1DB954] hover:text-black focus-visible:outline-2 focus-visible:outline-[#1DB954]"
                              >
                                <ChevronLeft className="h-5 w-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setActiveIndex(
                                    (prev) => (prev + 1) % project.galeria.length,
                                  )
                                }
                                aria-label="Siguiente foto"
                                className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-all hover:bg-[#1DB954] hover:text-black focus-visible:outline-2 focus-visible:outline-[#1DB954]"
                              >
                                <ChevronRight className="h-5 w-5" />
                              </button>
                            </>
                          )}
                        </div>

                        {/* Pie de foto con contador */}
                        <div className="flex items-center justify-between gap-4 border-t border-white/8 bg-[#141414] px-4 py-2.5">
                          <p className="text-xs text-[#D4D4D4] sm:text-sm">
                            {currentPhoto.caption}
                          </p>
                          <span className="font-mono shrink-0 text-xs tabular-nums text-[#B3B3B3]">
                            {activeIndex + 1} / {project.galeria.length}
                          </span>
                        </div>
                      </>
                    );
                  })()}
                </div>

                {/* Tira de miniaturas seleccionables */}
                {project.galeria.length > 1 && (
                  <div className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3">
                    {project.galeria.map((item, idx) => {
                      const isActive = idx === activeIndex;
                      const isThumbBroken = brokenUrls[item.url];
                      return (
                        <button
                          key={item.url}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`Ver captura ${idx + 1}: ${item.caption}`}
                          aria-pressed={isActive}
                          className={`group overflow-hidden rounded-lg border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954] ${
                            isActive
                              ? 'border-[#1DB954] ring-1 ring-[#1DB954]'
                              : 'border-white/10 opacity-65 hover:opacity-100'
                          }`}
                        >
                          {!isThumbBroken ? (
                            <img
                              src={item.url}
                              alt={item.alt}
                              referrerPolicy="no-referrer"
                              onError={() => markBroken(item.url)}
                              className="aspect-video w-full object-cover transition-transform duration-200 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex aspect-video w-full items-center justify-center bg-[#242424] text-[#1DB954]">
                              <Images className="h-5 w-5" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* Información técnica extendida y características clave */}
            <div className="mt-7 grid grid-cols-1 gap-6 border-t border-white/8 pt-6 md:grid-cols-[1.2fr_1fr]">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Arquitectura y solución técnica
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#D4D4D4]">
                  {project.resumenExtendido.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Tecnologías utilizadas */}
                <div className="mt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-[#B3B3B3]">
                    Tecnologías aplicadas
                  </h4>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                    {project.tecnologias.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTech(tech);
                            onClose();
                          }}
                          className="font-mono text-[#1DB954] transition-colors hover:text-[#1ED760] hover:underline"
                        >
                          #{tech}
                        </button>
                        {idx < project.tecnologias.length - 1 && (
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#242424]/70 p-5">
                <h3 className="font-display text-base font-bold text-white">
                  Capacidades clave
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#D4D4D4]">
                  {project.caracteristicasClave.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1DB954]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Botones de acción del proyecto */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-5 py-2.5 text-sm font-semibold text-black transition-all duration-150 hover:bg-[#1ED760]"
                >
                  <span>Abrir demo en vivo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2E2E2E] hover:text-[#1DB954]"
                >
                  <Code2 className="h-4 w-4" />
                  <span>Ver repositorio</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => onShare(project)}
                className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-4 py-2.5 text-sm font-medium text-[#B3B3B3] transition-colors hover:bg-[#2E2E2E] hover:text-white"
              >
                <Share2 className="h-4 w-4" />
                <span>Compartir proyecto</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
