import React, { useState } from 'react';
import { MapPin, ArrowUpRight, User } from 'lucide-react';
import type { DeveloperProfile } from '../types/portfolio';

interface SidebarProfileProps {
  profile: DeveloperProfile;
  onOpenProfile: () => void;
}

/**
 * Columna izquierda (Perfil Rápido):
 * Muestra avatar circular, nombre, usuario, bio corta de 2 líneas y estadísticas clave.
 */
export const SidebarProfile: React.FC<SidebarProfileProps> = ({
  profile,
  onOpenProfile,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <aside aria-label="Perfil rápido del desarrollador" className="lg:sticky lg:top-24">
      <div className="rounded-xl border border-white/6 bg-[#181818] p-5 transition-colors duration-200">
        {/* Cabecera de perfil: compacta horizontal en móvil, vertical centrada en escritorio */}
        <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-4">
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Ver perfil completo de ${profile.nombre}`}
            className="group relative shrink-0 overflow-hidden rounded-full ring-2 ring-white/10 transition-all duration-150 hover:ring-[#1DB954] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
          >
            {!imgError ? (
              <img
                src={profile.avatarUrl}
                alt={`Retrato de ${profile.nombre}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-16 w-16 object-cover transition-transform duration-200 group-hover:scale-105 lg:h-20 lg:w-20"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center bg-[#242424] text-[#1DB954] lg:h-20 lg:w-20">
                <User className="h-8 w-8" />
              </div>
            )}
          </button>

          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={onOpenProfile}
              className="text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
            >
              <h1 className="font-display truncate text-lg font-bold tracking-tight text-white transition-colors hover:text-[#1DB954] lg:text-xl">
                {profile.nombre}
              </h1>
            </button>
            <p className="font-mono text-xs text-[#B3B3B3]">{profile.usuario}</p>
            <p className="mt-1 text-xs font-medium text-[#1DB954]">{profile.titular}</p>
          </div>
        </div>

        {/* Bio corta de 2 líneas */}
        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#B3B3B3]">
          {profile.bioCorta}
        </p>

        {/* Ubicación */}
        <div className="mt-3 flex items-center gap-1.5 text-xs text-[#B3B3B3]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1DB954]" />
          <span className="truncate">{profile.ubicacion}</span>
        </div>

        {/* Divisor sutil */}
        <div className="my-4 h-px bg-white/8" />

        {/* Estadísticas en numerales tabulares */}
        <div className="grid grid-cols-3 gap-2 text-center lg:text-left">
          <div>
            <p className="font-mono text-base font-semibold tabular-nums text-white">
              {profile.estadisticas.proyectos}
            </p>
            <p className="text-xs text-[#B3B3B3]">Proyectos</p>
          </div>
          <div>
            <p className="font-mono text-base font-semibold tabular-nums text-white">
              {profile.estadisticas.estrellas}
            </p>
            <p className="text-xs text-[#B3B3B3]">Estrellas</p>
          </div>
          <div>
            <p className="font-mono text-base font-semibold tabular-nums text-white">
              {profile.estadisticas.seguidores}
            </p>
            <p className="text-xs text-[#B3B3B3]">Seguidores</p>
          </div>
        </div>

        {/* Acceso directo al modal "Sobre mí" */}
        <button
          type="button"
          onClick={onOpenProfile}
          className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#242424] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2E2E2E] hover:text-[#1DB954] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
        >
          <span>Ver perfil completo</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};
