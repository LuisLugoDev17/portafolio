import React from 'react';

interface NavbarProps {
  onGoHome: () => void;
  onOpenAbout: () => void;
  onGoFeatured: () => void;
  onOpenContact: () => void;
}

/**
 * Barra de navegación superior siguiendo una estructura limpia de 3 zonas:
 * Marca a la izquierda, enlaces de navegación al centro y CTA verde destacado a la derecha.
 */
export const Navbar: React.FC<NavbarProps> = ({
  onGoHome,
  onOpenAbout,
  onGoFeatured,
  onOpenContact,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#121212]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zona 1: Marca (elemento de texto único) */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-white transition-colors hover:text-[#1DB954] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
        >
          Dev.Social
        </button>

        {/* Zona 2: Enlaces de navegación en una sola línea */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-sm font-medium text-[#B3B3B3] md:flex"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={onOpenAbout}
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Sobre mí
          </button>
          <button
            type="button"
            onClick={onGoFeatured}
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Destacados
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1DB954]"
          >
            Contacto
          </button>
        </nav>

        {/* Zona 3: Acción primaria destacada en verde Spotify */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenAbout}
            className="shrink-0 whitespace-nowrap text-xs font-medium text-[#B3B3B3] transition-colors hover:text-white md:hidden"
          >
            Sobre mí
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="shrink-0 whitespace-nowrap rounded-full bg-[#1DB954] px-5 py-2 text-sm font-semibold text-black transition-all duration-150 hover:scale-[1.02] hover:bg-[#1ED760] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
          >
            Contactar
          </button>
        </div>
      </div>
    </header>
  );
};
