/**
 * @file Modal.tsx
 * @description Componente de modal para mostrar una imagen en alta resolución.
 * Se superpone al resto de la página y se puede cerrar haciendo clic fuera
 * de la imagen o presionando la tecla 'Escape'.
 *
 * @requires react
 * @requires ../types
 */

import React, { useEffect } from 'react';
import { Image } from '../types';

// --- Props para el componente Modal ---
interface ModalProps {
    image: Image;   // El objeto de la imagen a mostrar.
    onClose: () => void; // Función para cerrar el modal.
}

// Función de utilidad para extraer el ID de una URL de picsum.photos.
const getPicsumId = (src: string): string | null => {
    const match = src.match(/\/id\/(\d+)\//);
    return match ? match[1] : null;
};

const Modal: React.FC<ModalProps> = ({ image, onClose }) => {
    // --- Efecto para Cerrar con la Tecla 'Escape' ---
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        // Limpieza: eliminar el listener cuando el componente se desmonta.
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    // --- Generación de `srcSet` para la imagen del modal ---
    const generateSrcSet = () => {
        const id = getPicsumId(image.src);
        if (!id) return '';
        const aspectRatio = image.width / image.height;
        const widths = [800, 1280, 1920]; // Tamaños más grandes para la vista del modal.
        return widths
            .map(w => `https://picsum.photos/id/${id}/${w}/${Math.round(w / aspectRatio)} ${w}w`)
            .join(', ');
    };

    // --- Fuente por defecto para la imagen del modal ---
    const defaultSrc = () => {
        const id = getPicsumId(image.src);
        if (!id) return image.src;
        const aspectRatio = image.width / image.height;
        return `https://picsum.photos/id/${id}/1280/${Math.round(1280 / aspectRatio)}`;
    }

    return (
        // Fondo oscuro semitransparente. Al hacer clic, se cierra el modal.
        <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            {/* Contenedor de la imagen. Se detiene la propagación del clic para no cerrar el modal. */}
            <div 
                className="relative max-w-4xl max-h-[90vh] bg-background-dark p-2 rounded-lg shadow-2xl animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                <img 
                    src={defaultSrc()}
                    srcSet={generateSrcSet()}
                    sizes="(max-width: 768px) 90vw, (max-width: 1280px) 80vw, 1200px"
                    alt={image.alt} 
                    className="max-w-full max-h-[calc(90vh-4rem)] object-contain"
                />
                 {/* Superposición con información de la imagen */}
                 <div className="absolute bottom-2 left-2 right-2 bg-black/50 text-white p-3 rounded-b-md">
                    <p id="modal-title" className="font-bold">{image.alt}</p>
                    <p className="text-sm text-text-subtle">Fotografía por {image.author}</p>
                </div>
                {/* Botón para cerrar el modal */}
                <button 
                    onClick={onClose} 
                    className="absolute top-2 right-2 text-white bg-black/50 rounded-full p-2 hover:bg-black/80 transition-colors"
                    aria-label="Cerrar modal"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            {/* Estilos CSS para las animaciones de entrada del modal (fade y scale) */}
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
                
                @keyframes scale-in {
                    from { transform: scale(0.9); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
            `}</style>
        </div>
    );
};

export default Modal;
