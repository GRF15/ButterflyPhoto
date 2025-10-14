/**
 * @file Gallery.tsx
 * @description Componente principal de la sección de la galería.
 * Muestra un título, una descripción y una cuadrícula de imágenes.
 * Itera sobre una lista de imágenes y renderiza un componente `GalleryImage` para cada una.
 *
 * @requires react
 * @requires ../types
 * @requires ./Section
 * @requires ./GalleryImage
 */

import React from 'react';
import { Image } from '../types';
import Section from './Section';
import GalleryImage from './GalleryImage';

// --- Props para el componente Gallery ---
interface GalleryProps {
    images: Image[]; // Array de objetos de imagen a mostrar.
    onImageClick: (image: Image) => void; // Función callback para abrir el modal.
}

const Gallery: React.FC<GalleryProps> = ({ images, onImageClick }) => {
    return (
        // Enuelto en `Section` para las animaciones de scroll.
        <Section id="gallery">
            <div className="bg-background-dark py-large">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Encabezado de la sección */}
                    <div className="text-center mb-medium section-title-container">
                        <h2 className="text-h2 mb-4">Galería</h2>
                        <p className="max-w-2xl mx-auto text-text-subtle">Explora una colección de momentos capturados a través de mi lente.</p>
                    </div>
                    
                    {/* Cuadrícula de imágenes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 section-content-container">
                        {images.map((image, index) => (
                           // Renderiza un componente por cada imagen en el array de datos.
                           <GalleryImage 
                                key={image.id} // Clave única para la optimización de React.
                                image={image} 
                                onImageClick={onImageClick} 
                                index={index} // Se pasa el índice para priorizar la carga de las primeras imágenes.
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Gallery;
