/**
 * @file constants.ts
 * @description Este archivo centraliza los datos estáticos de la aplicación.
 * Separar los datos del código de los componentes facilita su mantenimiento y actualización.
 * 
 * @requires ./types
 */

import { Image, CarouselSlide } from './types';

// --- Datos para el Carrusel de Destacados ---
// Un array de objetos `CarouselSlide` que alimenta el componente FeaturedCarousel.
// Cada objeto contiene el título y la URL de la imagen para una diapositiva.
export const FEATURED_SLIDES: CarouselSlide[] = [
    { title: "Calle de ciudad", src: "https://picsum.photos/id/1074/800/1200" },
    { title: "Retrato en primer plano", src: "https://picsum.photos/id/1005/800/1200" },
    { title: "Pareja de boda", src: "https://picsum.photos/id/1011/800/1200" },
    { title: "Detalle arquitectónico", src: "https://picsum.photos/id/1072/800/1200" },
    { title: "Animal salvaje", src: "https://picsum.photos/id/218/800/1200" },
    { title: "Formas abstractas", src: "https://picsum.photos/id/1016/800/1200" },
    { title: "Comida", src: "https://picsum.photos/id/1080/800/1200" },
    { title: "Atardecer en la playa", src: "https://picsum.photos/id/1018/800/1200" },
    { title: "Retrato en blanco y negro", src: "https://picsum.photos/id/1027/800/1200" },
];

// --- Datos para la Galería de Imágenes ---
// Un array de objetos `Image` que alimenta el componente Gallery.
// Cada objeto contiene todos los detalles necesarios para renderizar una imagen en la galería,
// incluyendo ID, fuente, texto alternativo, autor y dimensiones para el aspect-ratio.
export const GALLERY_IMAGES: Image[] = [
    { id: 1, src: "https://picsum.photos/id/237/800/600", alt: "A black dog", author: "Vicious Streak", width: 800, height: 600 },
    { id: 2, src: "https://picsum.photos/id/101/800/600", alt: "A man on a pier", author: "John Doe", width: 800, height: 600 },
    { id: 3, src: "https://picsum.photos/id/1011/800/600", alt: "A woman in a field", author: "Jane Smith", width: 800, height: 600 },
    { id: 4, src: "https://picsum.photos/id/1025/800/600", alt: "A pug dog", author: "Peter Pan", width: 800, height: 600 },
    { id: 5, src: "https://picsum.photos/id/1040/800/600", alt: "A colorful building", author: "Amy Winehouse", width: 800, height: 600 },
    { id: 6, src: "https://picsum.photos/id/1062/800/600", alt: "A taxi cab", author: "Robert De Niro", width: 800, height: 600 },
    { id: 7, src: "https://picsum.photos/id/1074/800/600", alt: "A coastline", author: "Leonardo DiCaprio", width: 800, height: 600 },
    { id: 8, src: "https://picsum.photos/id/1084/800/600", alt: "A lone tree", author: "Al Pacino", width: 800, height: 600 },
    { id: 9, src: "https://picsum.photos/id/20/800/600", alt: "A mountain range", author: "Meryl Streep", width: 800, height: 600 },
    { id: 10, src: "https://picsum.photos/id/24/800/600", alt: "A butterfly", author: "Kate Winslet", width: 800, height: 600 },
    { id: 11, src: "https://picsum.photos/id/30/800/600", alt: "A city skyline", author: "Tom Hanks", width: 800, height: 600 },
    { id: 12, src: "https://picsum.photos/id/33/800/600", alt: "A desert landscape", author: "Denzel Washington", width: 800, height: 600 },
    { id: 13, src: "https://picsum.photos/id/42/800/600", alt: "A wheat field", author: "Julia Roberts", width: 800, height: 600 },
    { id: 14, src: "https://picsum.photos/id/45/800/600", alt: "A vintage car", author: "Brad Pitt", width: 800, height: 600 },
    { id: 15, src: "https://picsum.photos/id/48/800/600", alt: "A hot air balloon", author: "Angelina Jolie", width: 800, height: 600 },
];
