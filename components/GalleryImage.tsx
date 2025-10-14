/**
 * @file GalleryImage.tsx
 * @description Componente para una única imagen en la galería.
 * Implementa optimizaciones de rendimiento clave:
 * 1.  **Lazy Loading:** La imagen solo se carga cuando está cerca de entrar en el viewport, usando IntersectionObserver.
 * 2.  **Imágenes Responsivas:** Utiliza `srcSet` y `sizes` para que el navegador cargue el tamaño de imagen más adecuado.
 * 3.  **Placeholder de Aspect Ratio:** Evita el "layout shift" (salto de contenido) reservando el espacio de la imagen antes de que cargue.
 *
 * @requires react
 * @requires ../types
 */

import React, { useState, useEffect, useRef } from 'react';
import { Image } from '../types';

// --- Props para el componente GalleryImage ---
interface GalleryImageProps {
    image: Image;
    onImageClick: (image: Image) => void;
    index: number;
}

// Función de utilidad para extraer el ID de una URL de picsum.photos.
const getPicsumId = (src: string): string | null => {
    const match = src.match(/\/id\/(\d+)\//);
    return match ? match[1] : null;
};

const GalleryImage: React.FC<GalleryImageProps> = ({ image, onImageClick, index }) => {
    // --- Estados del Componente ---
    const [isVisible, setIsVisible] = useState(false); // ¿Está el componente en el viewport?
    const [isLoaded, setIsLoaded] = useState(false);  // ¿Se ha cargado la imagen?
    const imgRef = useRef<HTMLDivElement | null>(null); // Referencia al div contenedor para el Observer.

    // --- Efecto para IntersectionObserver (Lazy Loading) ---
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Si el elemento es visible...
                if (entry.isIntersecting) {
                    setIsVisible(true); // Activa la carga de la imagen.
                    observer.unobserve(entry.target); // Deja de observar este elemento.
                }
            },
            {
                // Carga la imagen 400px antes de que entre en el viewport.
                rootMargin: '0px 0px 400px 0px',
            }
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        // Función de limpieza para desobservar al desmontar.
        return () => {
            if (imgRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(imgRef.current);
            }
        };
    }, []);

    // --- Generación de `srcSet` para imágenes responsivas ---
    const generateSrcSet = () => {
        const id = getPicsumId(image.src);
        if (!id) return '';
        const aspectRatio = image.width / image.height;
        const widths = [400, 800, 1200]; // Diferentes tamaños de imagen a ofrecer.
        return widths
            .map(w => `https://picsum.photos/id/${id}/${w}/${Math.round(w / aspectRatio)} ${w}w`)
            .join(', ');
    };

    // --- Técnica del Placeholder de Aspect Ratio ---
    // Calcula el padding-bottom en porcentaje para que el div contenedor
    // mantenga la proporción de la imagen y evite que el layout "salte" al cargarla.
    const aspectRatio = (image.height / image.width) * 100;

    return (
        <div
            ref={imgRef}
            className="group relative overflow-hidden rounded-lg bg-black/20 cursor-pointer"
            style={{ paddingBottom: `${aspectRatio}%` }}
            onClick={() => onImageClick(image)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && onImageClick(image)}
        >
            {/* La imagen solo se renderiza si `isVisible` es true, iniciando la carga. */}
            {isVisible && (
                 <img
                    src={image.src}
                    srcSet={generateSrcSet()}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={image.alt}
                    className={`
                        absolute top-0 left-0 w-full h-full object-cover
                        transition-all duration-500 ease-in-out group-hover:scale-110
                        ${isLoaded ? 'opacity-100' : 'opacity-0'}
                    `}
                    onLoad={() => setIsLoaded(true)} // Activa la transición de opacidad cuando la imagen carga.
                    loading="lazy" // Atributo nativo de lazy loading como fallback.
                    fetchPriority={index < 6 ? "high" : "auto"} // Prioriza la carga de las primeras imágenes.
                />
            )}
            
            {/* Overlay con información de la imagen que aparece al hacer hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white">
                    <p className="font-bold">{image.alt}</p>
                    <p className="text-sm text-text-subtle">{image.author}</p>
                </div>
            </div>
        </div>
    );
};

export default GalleryImage;
