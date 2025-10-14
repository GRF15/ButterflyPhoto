/**
 * @file types.ts
 * @description Este archivo centraliza las definiciones de tipos de TypeScript para todo el proyecto.
 * Ayuda a mantener la consistencia de los datos y proporciona autocompletado y seguridad de tipos.
 */

// --- Interface para una Imagen de la Galería ---
// Define la estructura de un objeto de imagen utilizado en la galería y el modal.
export interface Image {
  id: number;         // Identificador único para la key de React.
  src: string;        // URL de la fuente de la imagen.
  alt: string;        // Texto alternativo para accesibilidad y SEO.
  author: string;     // Nombre del autor/fotógrafo.
  width: number;      // Ancho original para calcular el aspect-ratio.
  height: number;     // Alto original para calcular el aspect-ratio.
}

// --- Interface para una Diapositiva del Carrusel ---
// Define la estructura de un objeto de diapositiva utilizado en el carrusel de destacados.
export interface CarouselSlide {
  title: string;      // Título que se muestra sobre la imagen en el carrusel.
  src: string;        // URL de la fuente de la imagen.
}
