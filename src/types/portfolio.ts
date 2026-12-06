export type SkillLevel = 'Nivel alto' | 'Nivel medio' | 'Nivel bajo';

export interface ProfileStats {
  proyectos: number;
  estrellas: string;
  seguidores: string;
}

export interface ExperienceItem {
  id: string;
  puesto: string;
  empresa: string;
  periodo: string;
  ubicacion: string;
  logros: string[];
}

export interface EducationItem {
  id: string;
  titulo: string;
  institucion: string;
  periodo: string;
}

export interface DeveloperProfile {
  nombre: string;
  usuario: string;
  titular: string;
  ubicacion: string;
  disponibilidad: string;
  bioCorta: string;
  bioCompleta: string[];
  avatarUrl: string;
  estadisticas: ProfileStats;
  experiencia: ExperienceItem[];
  educacion: EducationItem[];
  stackCompleto: string[];
  contacto: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface ProjectComment {
  id: string;
  autor: string;
  usuario: string;
  rol: string;
  fecha: string;
  texto: string;
}

export interface ProjectGalleryImage {
  url: string;
  alt: string;
  caption: string;
}

export interface ProjectPost {
  id: string;
  titulo: string;
  fecha: string;
  categoria: string;
  rol: string;
  duracion: string;
  metricaDestacada: string;
  descripcion: string;
  resumenExtendido: string[];
  caracteristicasClave: string[];
  imagenUrl: string;
  imagenAlt: string;
  galeria: ProjectGalleryImage[];
  tecnologias: string[];
  likesIniciales: number;
  demoUrl: string;
  repoUrl: string;
  comentariosIniciales: ProjectComment[];
}

export interface SkillItem {
  nombre: string;
  nivel: SkillLevel;
  experiencia: string;
}

export interface FeaturedProject {
  id: string;
  postId: string;
  titulo: string;
  subtitulo: string;
  estrellas: string;
}
