import React from 'react';
import { Search, X } from 'lucide-react';
import type {
  DeveloperProfile,
  ProjectComment,
  ProjectPost,
} from '../types/portfolio';
import { PostCard } from './PostCard';

interface FeedProps {
  posts: ProjectPost[];
  author: DeveloperProfile;
  searchQuery: string;
  selectedTech: string;
  availableTechs: string[];
  likedPostIds: Record<string, boolean>;
  commentsByPostId: Record<string, ProjectComment[]>;
  highlightedPostId: string | null;
  onSearchChange: (value: string) => void;
  onSelectTech: (tech: string) => void;
  onResetFilters: () => void;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, authorName: string, text: string) => void;
  onShare: (post: ProjectPost) => void;
  onOpenProfile: () => void;
  onOpenProject: (post: ProjectPost) => void;
}

/**
 * Columna central (El Feed):
 * Contiene buscador, barra interactiva de filtros por tecnología y listado de publicaciones.
 */
export const Feed: React.FC<FeedProps> = ({
  posts,
  author,
  searchQuery,
  selectedTech,
  availableTechs,
  likedPostIds,
  commentsByPostId,
  highlightedPostId,
  onSearchChange,
  onSelectTech,
  onResetFilters,
  onToggleLike,
  onAddComment,
  onShare,
  onOpenProfile,
  onOpenProject,
}) => {
  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedTech !== 'Todos';

  return (
    <main aria-label="Feed de proyectos" className="min-w-0 space-y-5">
      {/* Cabecera de búsqueda y filtros por tecnología */}
      <section className="rounded-xl border border-white/6 bg-[#181818] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            Publicaciones recientes
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#B3B3B3]">
            {posts.length}{' '}
            {posts.length === 1 ? 'proyecto mostrado' : 'proyectos mostrados'}
          </span>
        </div>

        {/* Buscador */}
        <div className="relative mt-3.5">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B3B3B3]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar proyectos, IA, tecnologías o palabras clave..."
            aria-label="Buscar proyectos en el feed"
            className="w-full rounded-lg border border-white/10 bg-[#242424] py-2.5 pr-10 pl-10 text-sm text-white placeholder-[#B3B3B3]/70 transition-colors focus:border-[#1DB954] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#B3B3B3] transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Barra de filtros interactivos por tecnología */}
        <div
          role="tablist"
          aria-label="Filtrar proyectos por tecnología"
          className="mt-3.5 flex flex-wrap items-center gap-2"
        >
          {availableTechs.map((tech) => {
            const isActive = selectedTech === tech;
            return (
              <button
                key={tech}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTech(tech)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954] ${
                  isActive
                    ? 'bg-[#1DB954] font-semibold text-black'
                    : 'bg-[#242424] text-[#B3B3B3] hover:bg-[#2E2E2E] hover:text-white'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </section>

      {/* Lista de publicaciones */}
      {posts.length > 0 ? (
        <div className="space-y-5">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              author={author}
              isLiked={Boolean(likedPostIds[post.id])}
              comments={commentsByPostId[post.id] ?? post.comentariosIniciales}
              isHighlighted={highlightedPostId === post.id}
              onToggleLike={onToggleLike}
              onAddComment={onAddComment}
              onShare={onShare}
              onSelectTech={onSelectTech}
              onOpenProfile={onOpenProfile}
              onOpenProject={onOpenProject}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/6 bg-[#181818] px-6 py-12 text-center">
          <p className="font-display text-base font-semibold text-white">
            No se encontraron proyectos con esos filtros
          </p>
          <p className="mt-1.5 text-sm text-[#B3B3B3]">
            Prueba con otra palabra clave o restablece la tecnología seleccionada.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 rounded-full bg-[#1DB954] px-5 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#1ED760]"
            >
              Restablecer filtros
            </button>
          )}
        </div>
      )}
    </main>
  );
};
