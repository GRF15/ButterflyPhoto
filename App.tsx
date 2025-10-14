/**
 * @file App.tsx
 * @description Componente raíz de la aplicación.
 * Este componente organiza la estructura principal de la página, gestiona el estado global
 * (como la imagen seleccionada para el modal) y ensambla todas las secciones y componentes.
 *
 * @requires react
 * @requires ./components/*
 * @requires ./constants
 * @requires ./types
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCarousel from './components/FeaturedCarousel';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Modal from './components/Modal';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import { FEATURED_SLIDES, GALLERY_IMAGES } from './constants';
import { Image } from './types';

function App() {
    // --- Estado del Modal ---
    // `selectedImage` almacena el objeto de la imagen que se debe mostrar en el modal.
    // Si es `null`, el modal no se muestra.
    const [selectedImage, setSelectedImage] = useState<Image | null>(null);

    // --- Manejadores de Eventos para el Modal ---
    /**
     * Abre el modal asignando la imagen clicada al estado `selectedImage`.
     * @param {Image} image - El objeto de la imagen que se va a mostrar.
     */
    const handleImageClick = (image: Image) => {
        setSelectedImage(image);
    };

    /**
     * Cierra el modal restableciendo el estado `selectedImage` a `null`.
     */
    const closeModal = () => {
        setSelectedImage(null);
    };

    // --- Efecto para el Desplazamiento Suave (Smooth Scrolling) ---
    useEffect(() => {
        /**
         * Intercepta los clics en los enlaces de anclaje (ej. <a href="#about">)
         * y realiza un desplazamiento suave en lugar del salto predeterminado del navegador.
         * @param {MouseEvent} event - El evento de clic.
         */
        const handleSmoothScroll = (event: MouseEvent) => {
            const anchor = (event.target as HTMLElement).closest('a');

            if (!anchor) return;

            const href = anchor.getAttribute('href');
            // Solo actuar si el href es un ancla (#)
            if (href && href.startsWith('#')) {
                event.preventDefault(); // Prevenir el comportamiento por defecto
                const targetId = href.substring(1) || 'hero'; // Si el href es solo "#", ir a 'hero'
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        };

        // Añadir el listener al montar el componente
        document.addEventListener('click', handleSmoothScroll);

        // Limpiar el listener al desmontar el componente para evitar fugas de memoria
        return () => {
            document.removeEventListener('click', handleSmoothScroll);
        };
    }, []); // El array vacío asegura que el efecto se ejecute solo una vez

    // --- Renderizado del Componente ---
    // Estructura principal de la página, ensamblando todos los componentes.
    return (
        <div className="bg-background-dark min-h-screen text-text-dark font-sans">
            <Header />
            <main>
                {/* Cada sección principal de la página */}
                <Hero />
                <FeaturedCarousel slides={FEATURED_SLIDES} />
                <Gallery images={GALLERY_IMAGES} onImageClick={handleImageClick} />
                <About />
                <Contact />
            </main>
            {/* Renderizado condicional del Modal: solo se muestra si `selectedImage` no es null */}
            {selectedImage && <Modal image={selectedImage} onClose={closeModal} />}
            <Footer />
            {/* Componente para el botón de "volver arriba" */}
            <ScrollToTopButton />
        </div>
    );
}

export default App;
