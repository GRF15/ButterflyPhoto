/**
 * @file FeaturedCarousel.tsx
 * @description Componente que muestra un carrusel 3D interactivo con trabajos destacados.
 * Es navegable mediante botones, gestos táctiles y teclado. La tarjeta central activa
 * tiene un efecto de inclinación 3D que responde al movimiento del ratón.
 *
 * @requires react
 * @requires ../types
 * @requires ./Section
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CarouselSlide } from '../types';
import Section from './Section';

// --- Componentes de Iconos SVG para navegación ---
const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);

// --- Props para el componente CarouselCard ---
interface CarouselCardProps {
    slide: CarouselSlide;
    isActive: boolean;
    displayOffset: number;
}

// --- Componente Interno: CarouselCard ---
// Representa una única tarjeta dentro del carrusel.
// Maneja el efecto de inclinación (tilt) cuando está activa.
const CarouselCard: React.FC<CarouselCardProps> = ({ slide, isActive, displayOffset }) => {
    // Estado para los estilos de transformación del efecto tilt.
    const [style, setStyle] = useState<React.CSSProperties>({});
    const cardRef = useRef<HTMLDivElement>(null);

    // Maneja el movimiento del ratón sobre la tarjeta activa.
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isActive || !cardRef.current) return;

        const card = cardRef.current;
        const { width, height, left, top } = card.getBoundingClientRect();
        
        const x = e.clientX - left;
        const y = e.clientY - top;

        // Calcula la rotación en base a la posición del cursor.
        const rotateY = ((x / width) - 0.5) * 30; // Rango de -15 a 15 grados
        const rotateX = -((y / height) - 0.5) * 30; // Rango de -15 a 15 grados

        setStyle({
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.1)`,
            transition: 'transform 0.1s ease-out',
        });
    };

    // Restablece la transformación cuando el ratón sale de la tarjeta.
    const handleMouseLeave = () => {
        if (!isActive) return;
        setStyle({
            transform: `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1.05)`,
            transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        });
    };

    const initialTransform = isActive ? 'scale(1.05)' : 'scale(1)';
    const opacity = isActive ? 1 : 0.85;

    return (
        <div 
            ref={cardRef}
            className="relative w-[280px] h-[420px] md:w-[320px] md:h-[480px] rounded-card shadow-medium overflow-hidden group"
            style={{
                ...style,
                transform: style.transform || initialTransform,
                opacity,
                transition: style.transition || 'opacity 0.3s ease-in-out, transform 0.3s ease-in-out',
                willChange: 'transform', // Optimización de rendimiento para animaciones.
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            aria-hidden={!isActive} // Mejora de accesibilidad.
        >
            <img 
                src={slide.src} 
                alt={slide.title} 
                className="w-full h-full object-cover"
                // Optimización de carga: carga con prioridad las imágenes más cercanas.
                loading={Math.abs(displayOffset) <= 2 ? "eager" : "lazy"}
                fetchPriority={Math.abs(displayOffset) <= 1 ? "high" : "auto"}
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
                <h3 className="text-white text-lg font-bold" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>
                    {slide.title}
                </h3>
            </div>
        </div>
    );
};

// --- Props para el componente FeaturedCarousel ---
interface FeaturedCarouselProps {
    slides: CarouselSlide[];
}

// --- Componente Principal: FeaturedCarousel ---
const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({ slides }) => {
    // Estado para el índice de la diapositiva activa (la del centro).
    const [currentIndex, setCurrentIndex] = useState(Math.floor(slides.length / 2));
    // Refs para manejar los gestos táctiles.
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);
    const carouselRef = useRef<HTMLDivElement>(null);

    // --- Funciones de Navegación ---
    const goToPrevious = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
    }, [slides.length]);

    const goToNext = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, [slides.length]);
    
    // --- Manejadores de Gestos Táctiles ---
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.targetTouches[0].clientX;
        touchEndX.current = e.targetTouches[0].clientX;
    };
    
    const handleTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.targetTouches[0].clientX;
    };
    
    const handleTouchEnd = () => {
        const swipeThreshold = 50; // Distancia mínima para considerar un swipe.
        const deltaX = touchEndX.current - touchStartX.current;

        if (Math.abs(deltaX) > swipeThreshold) {
            if (deltaX < 0) goToNext(); // Swipe a la izquierda.
            else goToPrevious(); // Swipe a la derecha.
        }
    };
    
    // --- Efecto para Navegación con Teclado ---
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') goToPrevious();
            if (e.key === 'ArrowRight') goToNext();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [goToPrevious, goToNext]);

    // --- Cálculo de Estilos para las Tarjetas ---
    // Esta función es el corazón del efecto 3D. Calcula la posición y transformación
    // de cada tarjeta basándose en su distancia con respecto a la tarjeta central.
    const getCardStyle = (offset: number) => {
        const absOffset = Math.abs(offset);

        // Oculta tarjetas muy lejanas para mejorar el rendimiento.
        if (absOffset > 4) {
            return { display: 'none' };
        }

        const transform = `
            rotateY(${offset * -15}deg)
            translateX(${offset * 22}%)
            translateZ(${-absOffset * 150}px)
            scale(${1 - absOffset * 0.1})
        `;

        return {
            transform,
            zIndex: slides.length - absOffset, // Las tarjetas más cercanas tienen un z-index mayor.
            opacity: absOffset > 2 ? 0 : 1, // Desvanece las tarjetas lejanas.
            transition: 'all 0.4s ease-out',
            filter: `blur(${absOffset * 1}px)`, // Añade desenfoque a las tarjetas lejanas.
        };
    };

    return (
        <Section id="featured">
            <div className="bg-background-dark py-large overflow-hidden relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center section-title-container">
                    <h2 className="text-h2 mb-4">Destacados</h2>
                    <p className="max-w-3xl mx-auto text-text-subtle mb-medium">
                        Una muestra de mis trabajos más recientes y favoritos. Explora las historias detrás de cada captura.
                    </p>
                </div>

                {/* Contenedor principal del carrusel con perspectiva 3D */}
                <div 
                    className="relative h-[450px] md:h-[600px] w-full flex items-center justify-center mt-8 section-content-container"
                    style={{ perspective: '1500px' }}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    ref={carouselRef}
                    role="region"
                    aria-label="Carrusel de trabajos destacados"
                >
                    <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
                        {slides.map((slide, index) => {
                            // Calcula el offset para posicionar cada tarjeta.
                            const offset = index - currentIndex;
                            
                            // Lógica para un carrusel infinito (aún no implementada visualmente, pero el offset está listo).
                            const total = slides.length;
                            let displayOffset = offset;
                            if (offset < -total / 2) displayOffset += total;
                            if (offset > total / 2) displayOffset -= total;

                            return (
                                <div 
                                    key={slide.src + index}
                                    className="absolute w-full h-full flex justify-center items-center top-0 left-0"
                                    style={getCardStyle(displayOffset)}
                                >
                                    <CarouselCard 
                                        slide={slide} 
                                        isActive={displayOffset === 0}
                                        displayOffset={displayOffset}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Botones de navegación (posicionados absolutamente) */}
                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 sm:px-8 md:px-16 z-40 pointer-events-none">
                    <button 
                        onClick={goToPrevious} 
                        className="pointer-events-auto p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                        aria-label="Previous slide"
                    >
                        <ArrowLeftIcon />
                    </button>
                    <button 
                        onClick={goToNext} 
                        className="pointer-events-auto p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                        aria-label="Next slide"
                    >
                        <ArrowRightIcon />
                    </button>
                </div>
            </div>
        </Section>
    );
};

export default FeaturedCarousel;