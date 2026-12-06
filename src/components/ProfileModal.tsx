import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  MapPin,
  Briefcase,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Copy,
  User,
} from 'lucide-react';
import type { DeveloperProfile } from '../types/portfolio';

interface ProfileModalProps {
  isOpen: boolean;
  focusSection: 'about' | 'contact';
  profile: DeveloperProfile;
  onClose: () => void;
  onCopyEmail: (email: string) => void;
}

/**
 * Modal expandido "Sobre Mí":
 * Presenta biografía extendida, experiencia laboral, educación, stack completo y botones de contacto.
 */
export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  focusSection,
  profile,
  onClose,
  onCopyEmail,
}) => {
  const [imgError, setImgError] = useState(false);
  const contactSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    if (focusSection === 'contact') {
      const timer = window.setTimeout(() => {
        contactSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, focusSection, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Fondo oscuro con desenfoque */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Contenedor del modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl sm:p-8"
          >
            {/* Botón de cierre */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar perfil"
              className="sticky top-0 float-right flex h-10 w-10 items-center justify-center rounded-full bg-[#242424] text-[#B3B3B3] transition-colors hover:bg-[#2E2E2E] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Cabecera principal del perfil */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="shrink-0 overflow-hidden rounded-full ring-2 ring-[#1DB954]/60">
                {!imgError ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`Fotografía de ${profile.nombre}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-24 w-24 object-cover sm:h-28 sm:w-28"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center bg-[#242424] text-[#1DB954] sm:h-28 sm:w-28">
                    <User className="h-10 w-10" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h2
                  id="profile-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {profile.nombre}
                </h2>
                <p className="mt-0.5 text-sm font-semibold text-[#1DB954]">
                  {profile.titular}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#B3B3B3]">
                  <span className="font-mono">{profile.usuario}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#1DB954]" />
                    {profile.ubicacion}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-white">{profile.disponibilidad}</span>
                </div>
              </div>
            </div>

            {/* Biografía completa */}
            <section className="mt-7 border-t border-white/8 pt-6">
              <h3 className="font-display text-base font-bold text-white">
                Sobre mí
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-[15px]">
                {profile.bioCompleta.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Experiencia laboral */}
            <section className="mt-7 border-t border-white/8 pt-6">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#1DB954]" />
                <h3 className="font-display text-base font-bold text-white">
                  Experiencia laboral
                </h3>
              </div>

              <div className="mt-4 divide-y divide-white/6">
                {profile.experiencia.map((exp) => (
                  <div key={exp.id} className="py-4 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {exp.puesto}
                        </h4>
                        <p className="text-xs font-medium text-[#1DB954]">
                          {exp.empresa} · {exp.ubicacion}
                        </p>
                      </div>
                      <span className="font-mono text-xs tabular-nums text-[#B3B3B3]">
                        {exp.periodo}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#B3B3B3]">
                      {exp.logros.map((logro, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span aria-hidden="true" className="text-[#1DB954]">
                            —
                          </span>
                          <span>{logro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Educación */}
            <section className="mt-7 border-t border-white/8 pt-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#1DB954]" />
                <h3 className="font-display text-base font-bold text-white">
                  Educación
                </h3>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profile.educacion.map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-lg bg-[#242424] p-4"
                  >
                    <p className="text-sm font-semibold text-white">
                      {edu.titulo}
                    </p>
                    <p className="mt-1 text-xs text-[#B3B3B3]">
                      {edu.institucion}
                    </p>
                    <p className="font-mono mt-2 text-xs tabular-nums text-[#1DB954]">
                      {edu.periodo}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Stack tecnológico completo */}
            <section className="mt-7 border-t border-white/8 pt-6">
              <h3 className="font-display text-base font-bold text-white">
                Stack tecnológico completo
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-[#D4D4D4]">
                {profile.stackCompleto.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span className="font-medium text-white">{tech}</span>
                    {idx < profile.stackCompleto.length - 1 && (
                      <span aria-hidden="true" className="mx-2.5 text-[#1DB954]">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </section>

            {/* Botones de contacto */}
            <section
              ref={contactSectionRef}
              className="mt-7 border-t border-white/8 pt-6"
            >
              <h3 className="font-display text-base font-bold text-white">
                Contacto directo
              </h3>
              <p className="mt-1 text-sm text-[#B3B3B3]">
                ¿Tienes un proyecto o vacante en mente? Conversemos.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.contacto.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-5 py-2.5 text-sm font-semibold text-black transition-all duration-150 hover:bg-[#1ED760]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Enviar correo</span>
                </a>

                <button
                  type="button"
                  onClick={() => onCopyEmail(profile.contacto.email)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2E2E2E]"
                >
                  <Copy className="h-4 w-4 text-[#1DB954]" />
                  <span>{profile.contacto.email}</span>
                </button>

                <a
                  href={profile.contacto.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2E2E2E] hover:text-[#1DB954]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={profile.contacto.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2E2E2E] hover:text-[#1DB954]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </section>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
