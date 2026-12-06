import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Heart,
  MessageCircle,
  Share2,
  ExternalLink,
  Code2,
  Send,
  User,
  Images,
} from 'lucide-react';
import type {
  DeveloperProfile,
  ProjectComment,
  ProjectPost,
} from '../types/portfolio';

interface PostCardProps {
  post: ProjectPost;
  author: DeveloperProfile;
  isLiked: boolean;
  comments: ProjectComment[];
  isHighlighted: boolean;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, authorName: string, text: string) => void;
  onShare: (post: ProjectPost) => void;
  onSelectTech: (tech: string) => void;
  onOpenProfile: () => void;
  onOpenProject: (post: ProjectPost) => void;
}

/**
 * Tarjeta de publicación individual en el feed.
 * Permite abrir el modal con galería de fotos al hacer clic en el proyecto,
 * además de likes en verde Spotify y comentarios en vivo.
 */
export const PostCard: React.FC<PostCardProps> = ({
  post,
  author,
  isLiked,
  comments,
  isHighlighted,
  onToggleLike,
  onAddComment,
  onShare,
  onSelectTech,
  onOpenProfile,
  onOpenProject,
}) => {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [imgError, setImgError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const totalLikes = post.likesIniciales + (isLiked ? 1 : 0);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, visitorName.trim() || 'Visitante', trimmed);
    setCommentText('');
  };

  return (
    <motion.article
      id={post.id}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-xl border bg-[#181818] p-5 transition-colors duration-200 hover:bg-[#1E1E1E] sm:p-6 ${
        isHighlighted
          ? 'border-[#1DB954]/70 ring-1 ring-[#1DB954]/40'
          : 'border-white/6'
      }`}
    >
      {/* Cabecera del autor y metadatos */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Abrir perfil de ${author.nombre}`}
            className="shrink-0 overflow-hidden rounded-full ring-1 ring-white/10 transition-all duration-150 hover:ring-[#1DB954] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
          >
            {!avatarError ? (
              <img
                src={author.avatarUrl}
                alt={author.nombre}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-11 w-11 object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center bg-[#242424] text-[#1DB954]">
                <User className="h-5 w-5" />
              </div>
            )}
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <button
                type="button"
                onClick={onOpenProfile}
                className="font-display truncate text-sm font-semibold text-white transition-colors hover:text-[#1DB954] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
              >
                {author.nombre}
              </button>
              <span className="font-mono text-xs text-[#B3B3B3]">
                {author.usuario}
              </span>
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-[#B3B3B3]">
              <span>{post.fecha}</span>
              <span aria-hidden="true">·</span>
              <span>{post.categoria}</span>
            </div>
          </div>
        </div>

        {/* Métrica textual limpia */}
        <span className="font-mono shrink-0 text-xs tabular-nums text-[#B3B3B3]">
          {post.metricaDestacada}
        </span>
      </div>

      {/* Título y descripción clicables para abrir la modal del proyecto */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => onOpenProject(post)}
          className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
        >
          <h2 className="font-display text-lg font-bold leading-snug text-white text-balance transition-colors group-hover:text-[#1DB954] sm:text-xl">
            {post.titulo}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B3B3B3] sm:text-[15px]">
            {post.descripcion}
          </p>
        </button>
      </div>

      {/* Etiquetas de tecnologías clicables */}
      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
        {post.tecnologias.map((tech, idx) => (
          <React.Fragment key={tech}>
            <button
              type="button"
              onClick={() => onSelectTech(tech)}
              className="font-mono text-[#1DB954] transition-colors hover:text-[#1ED760] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
            >
              #{tech}
            </button>
            {idx < post.tecnologias.length - 1 && (
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Imagen representativa del proyecto: al hacer clic abre la modal con galería */}
      <button
        type="button"
        onClick={() => onOpenProject(post)}
        aria-label={`Ver galería de fotos y detalles de ${post.titulo}`}
        className="group relative mt-4 block w-full overflow-hidden rounded-lg border border-white/6 bg-[#242424] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
      >
        {!imgError ? (
          <img
            src={post.imagenUrl}
            alt={post.imagenAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#242424] to-[#141414] p-6 text-center">
            <Code2 className="h-8 w-8 text-[#1DB954]" />
            <p className="font-display text-sm font-semibold text-white">
              {post.titulo}
            </p>
          </div>
        )}

        {/* Indicador sutil sobre la fotografía para descubrir la galería */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3 opacity-90 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-black/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <Images className="h-3.5 w-3.5 text-[#1DB954]" />
            <span>Galería · {post.galeria.length} fotos</span>
          </span>
        </div>
      </button>

      {/* Barra de acciones sociales y enlaces del proyecto */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3.5">
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Botón Me gusta */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleLike(post.id)}
            aria-pressed={isLiked}
            className={`flex min-h-10 items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954] ${
              isLiked
                ? 'bg-[#1DB954]/12 text-[#1DB954]'
                : 'text-[#B3B3B3] hover:bg-[#242424] hover:text-white'
            }`}
          >
            <Heart
              className={`h-4 w-4 transition-transform duration-150 ${
                isLiked ? 'scale-110 fill-[#1DB954] text-[#1DB954]' : ''
              }`}
            />
            <span className="font-mono text-xs tabular-nums">{totalLikes}</span>
          </motion.button>

          {/* Botón Comentarios */}
          <button
            type="button"
            onClick={() => setCommentsOpen((prev) => !prev)}
            aria-expanded={commentsOpen}
            className={`flex min-h-10 items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954] ${
              commentsOpen
                ? 'bg-[#242424] text-white'
                : 'text-[#B3B3B3] hover:bg-[#242424] hover:text-white'
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            <span className="font-mono text-xs tabular-nums">
              {comments.length}
            </span>
          </button>

          {/* Botón Compartir */}
          <button
            type="button"
            onClick={() => onShare(post)}
            className="flex min-h-10 items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#B3B3B3] transition-colors duration-150 hover:bg-[#242424] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1DB954]"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden text-xs sm:inline">Compartir</span>
          </button>
        </div>

        {/* Enlaces rápidos y apertura de detalles */}
        <div className="flex items-center gap-3 text-xs font-medium">
          <button
            type="button"
            onClick={() => onOpenProject(post)}
            className="text-[#B3B3B3] transition-colors hover:text-white"
          >
            Ver detalles
          </button>
          <span aria-hidden="true" className="text-white/15">
            ·
          </span>
          <a
            href={post.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#B3B3B3] transition-colors hover:text-white"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Código</span>
          </a>
          <a
            href={post.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[#1DB954] transition-colors hover:text-[#1ED760]"
          >
            <span>Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Panel de comentarios interactivo */}
      <AnimatePresence initial={false}>
        {commentsOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 border-t border-white/8 pt-4"
          >
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Comentarios ({comments.length})
            </h3>

            {/* Lista de comentarios existentes */}
            <div className="mt-3 divide-y divide-white/6">
              {comments.map((comment) => (
                <div key={comment.id} className="py-3 first:pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white">
                        {comment.autor}
                      </span>
                      <span className="font-mono text-[11px] text-[#B3B3B3]">
                        {comment.usuario}
                      </span>
                      <span aria-hidden="true" className="text-white/20">
                        ·
                      </span>
                      <span className="text-[11px] text-[#B3B3B3]">
                        {comment.rol}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#B3B3B3]">
                      {comment.fecha}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#D4D4D4]">
                    {comment.texto}
                  </p>
                </div>
              ))}
            </div>

            {/* Formulario para publicar nuevo comentario */}
            <form onSubmit={handleSubmitComment} className="mt-3 space-y-2.5">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[160px_1fr]">
                <input
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Tu nombre (opcional)"
                  aria-label="Tu nombre"
                  className="rounded-lg border border-white/10 bg-[#242424] px-3 py-2 text-xs text-white placeholder-[#B3B3B3]/60 transition-colors focus:border-[#1DB954] focus:outline-none"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Escribe un comentario sobre este proyecto..."
                    aria-label="Escribe un comentario"
                    className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#242424] px-3 py-2 text-xs text-white placeholder-[#B3B3B3]/60 transition-colors focus:border-[#1DB954] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!commentText.trim()}
                    className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1DB954] px-4 py-2 text-xs font-semibold text-black transition-all duration-150 hover:bg-[#1ED760] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Publicar</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};
