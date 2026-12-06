/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  FEATURED_PROJECTS,
  PROJECT_POSTS,
  SKILLS_LIST,
} from './data/mockData';
import type { ProjectComment, ProjectPost } from './types/portfolio';
import { Navbar } from './components/Navbar';
import { SidebarProfile } from './components/SidebarProfile';
import { Feed } from './components/Feed';
import { WidgetsSidebar } from './components/WidgetsSidebar';
import { ProfileModal } from './components/ProfileModal';
import { ProjectModal } from './components/ProjectModal';

const BASE_FILTER_TECHS = [
  'Todos',
  'IA',
  'RAG',
  'Python',
  'React',
  'TypeScript',
  'Tailwind',
  'Next.js',
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('Todos');
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>({});
  const [commentsByPostId, setCommentsByPostId] = useState<
    Record<string, ProjectComment[]>
  >(() =>
    PROJECT_POSTS.reduce<Record<string, ProjectComment[]>>((acc, post) => {
      acc[post.id] = post.comentariosIniciales;
      return acc;
    }, {}),
  );

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalFocus, setProfileModalFocus] = useState<'about' | 'contact'>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectPost | null>(null);
  const [highlightedPostId, setHighlightedPostId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!highlightedPostId) return;
    const timer = window.setTimeout(() => setHighlightedPostId(null), 2200);
    return () => window.clearTimeout(timer);
  }, [highlightedPostId]);

  const availableTechs = useMemo(() => {
    if (BASE_FILTER_TECHS.includes(selectedTech)) {
      return BASE_FILTER_TECHS;
    }
    return [...BASE_FILTER_TECHS, selectedTech];
  }, [selectedTech]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECT_POSTS.filter((post) => {
      const matchesTech =
        selectedTech === 'Todos' ||
        post.tecnologias.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase(),
        );

      const matchesQuery =
        query.length === 0 ||
        post.titulo.toLowerCase().includes(query) ||
        post.descripcion.toLowerCase().includes(query) ||
        post.categoria.toLowerCase().includes(query) ||
        post.tecnologias.some((tech) => tech.toLowerCase().includes(query));

      return matchesTech && matchesQuery;
    });
  }, [searchQuery, selectedTech]);

  const handleGoHome = () => {
    setSearchQuery('');
    setSelectedTech('Todos');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAbout = () => {
    setSelectedProject(null);
    setProfileModalFocus('about');
    setIsProfileModalOpen(true);
  };

  const handleOpenContact = () => {
    setSelectedProject(null);
    setProfileModalFocus('contact');
    setIsProfileModalOpen(true);
  };

  const handleGoFeatured = () => {
    const el = document.getElementById('widget-destacados');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleLike = (postId: string) => {
    setLikedPostIds((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const handleAddComment = (postId: string, authorName: string, text: string) => {
    const newComment: ProjectComment = {
      id: `c-${Date.now()}`,
      autor: authorName,
      usuario: `@${authorName.toLowerCase().replace(/[^a-z0-9]/g, '') || 'visitante'}`,
      rol: 'Comunidad',
      fecha: 'Hace un momento',
      texto: text,
    };

    setCommentsByPostId((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] ?? []), newComment],
    }));
    showToast('Comentario publicado');
  };

  const handleSharePost = async (post: ProjectPost) => {
    const shareText = `${post.titulo} — ${post.demoUrl}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
      showToast('Enlace del proyecto copiado al portapapeles');
    } catch {
      showToast('Proyecto listo para compartir');
    }
  };

  const handleCopyEmail = async (email: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      }
      showToast(`Correo copiado: ${email}`);
    } catch {
      showToast(`Correo: ${email}`);
    }
  };

  const handleSelectFeatured = (postId: string) => {
    const targetProject = PROJECT_POSTS.find((p) => p.id === postId) ?? null;
    if (targetProject) {
      setSelectedProject(targetProject);
    }
    setHighlightedPostId(postId);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Navbar
        onGoHome={handleGoHome}
        onOpenAbout={handleOpenAbout}
        onGoFeatured={handleGoFeatured}
        onOpenContact={handleOpenContact}
      />

      {/* Layout responsivo de 3 columnas en escritorio, apilado natural en móvil */}
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-6 px-4 pt-6 pb-16 sm:px-6 lg:grid-cols-[270px_minmax(0,1fr)_300px] lg:items-start lg:gap-7 lg:px-8">
        {/* Columna Izquierda: Perfil Rápido */}
        <SidebarProfile
          profile={DEVELOPER_PROFILE}
          onOpenProfile={handleOpenAbout}
        />

        {/* Columna Central: Feed de Proyectos */}
        <Feed
          posts={filteredPosts}
          author={DEVELOPER_PROFILE}
          searchQuery={searchQuery}
          selectedTech={selectedTech}
          availableTechs={availableTechs}
          likedPostIds={likedPostIds}
          commentsByPostId={commentsByPostId}
          highlightedPostId={highlightedPostId}
          onSearchChange={setSearchQuery}
          onSelectTech={setSelectedTech}
          onResetFilters={() => {
            setSearchQuery('');
            setSelectedTech('Todos');
          }}
          onToggleLike={handleToggleLike}
          onAddComment={handleAddComment}
          onShare={handleSharePost}
          onOpenProfile={handleOpenAbout}
          onOpenProject={(post) => setSelectedProject(post)}
        />

        {/* Columna Derecha: Widgets */}
        <WidgetsSidebar
          skills={SKILLS_LIST}
          featuredProjects={FEATURED_PROJECTS}
          onSelectFeatured={handleSelectFeatured}
        />
      </div>

      {/* Pie de página discreto */}
      <footer className="border-t border-white/6 py-6 text-center text-xs text-[#B3B3B3]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.nombre} · Dev.Social
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleOpenAbout}
              className="transition-colors hover:text-white"
            >
              Sobre mí
            </button>
            <button
              type="button"
              onClick={handleOpenContact}
              className="transition-colors hover:text-[#1DB954]"
            >
              Contacto
            </button>
          </div>
        </div>
      </footer>

      {/* Modal expandido "Sobre Mí" */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        focusSection={profileModalFocus}
        profile={DEVELOPER_PROFILE}
        onClose={() => setIsProfileModalOpen(false)}
        onCopyEmail={handleCopyEmail}
      />

      {/* Modal de detalle de proyecto con galería de fotos */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onShare={handleSharePost}
        onSelectTech={setSelectedTech}
      />

      {/* Toast discreto de confirmación */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className="fixed right-4 bottom-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-[#242424] px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:right-6"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1DB954]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
