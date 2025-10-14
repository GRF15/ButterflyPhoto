/**
 * @file ScrollToTopButton.tsx
 * @description Un botón flotante que aparece cuando el usuario se desplaza hacia abajo
 * y que, al hacer clic, desplaza suavemente la página de vuelta al inicio.
 *
 * @requires react
 */

import React, { useState, useEffect } from 'react';

// --- Componente de Icono SVG ---
const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12 7-7 7 7"/>
        <path d="M12 19V5"/>
    </svg>
);

const ScrollToTopButton: React.FC = () => {
    // --- Estado para la Visibilidad del Botón ---
    // `isVisible` determina si el botón debe mostrarse.
    const [isVisible, setIsVisible] = useState(false);

    // --- Efecto para Detectar el Scroll ---
    useEffect(() => {
        // Función que se ejecuta cada vez que el usuario hace scroll.
        const toggleVisibility = () => {
            // Si la posición de scroll vertical es mayor a 300px, muestra el botón.
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        // Añade el listener de scroll al montar el componente.
        window.addEventListener('scroll', toggleVisibility);

        // Limpia el listener al desmontar el componente para evitar fugas de memoria.
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    // --- Función para Desplazar al Inicio ---
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Anima el desplazamiento.
        });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`
                fixed bottom-8 right-8 bg-btn-primary text-white p-3 rounded-full shadow-lg
                hover:bg-btn-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 
                focus:ring-offset-background-dark focus:ring-secondary 
                transition-all duration-300 ease-in-out transform
                ${
                    // Clases condicionales para la animación de entrada/salida (fade y slide).
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }
            `}
            aria-label="Scroll to top"
            aria-hidden={!isVisible}
        >
            <ArrowUpIcon />
        </button>
    );
};

export default ScrollToTopButton;
