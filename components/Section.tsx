/**
 * @file Section.tsx
 * @description Componente "wrapper" reutilizable para las secciones principales de la página.
 * Su principal responsabilidad es detectar cuándo la sección entra en el viewport (área visible)
 * del navegador y aplicar la clase `is-visible`. Esta clase activa las animaciones CSS
 * definidas en `index.html` para los títulos y el contenido.
 *
 * @requires react
 */

import React, { useState, useEffect, useRef, ReactNode } from 'react';

// --- Props para el componente Section ---
interface SectionProps {
    children: ReactNode; // El contenido que será envuelto por la sección.
    id: string;          // Un ID para el anclaje de la navegación.
}

const Section: React.FC<SectionProps> = ({ children, id }) => {
    // --- Estado para la Visibilidad ---
    // `isVisible` se vuelve `true` cuando la sección entra en el viewport y nunca vuelve a `false`.
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement | null>(null); // Referencia al elemento <section>.

    // --- Efecto para IntersectionObserver ---
    useEffect(() => {
        // IntersectionObserver es una API del navegador que permite detectar de forma eficiente
        // cuándo un elemento entra o sale del viewport.
        const observer = new IntersectionObserver(
            ([entry]) => {
                // `entry.isIntersecting` es `true` si el elemento está visible.
                if (entry.isIntersecting) {
                    setIsVisible(true); // Actualiza el estado para aplicar la clase.
                    observer.unobserve(entry.target); // Una vez visible, deja de observar para ahorrar recursos.
                }
            },
            {
                // `threshold` indica qué porcentaje del elemento debe estar visible para disparar el callback.
                // 0.1 significa que se activará cuando el 10% de la sección sea visible.
                threshold: 0.1,
            }
        );

        // Comienza a observar el elemento `section` si existe.
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        // Función de limpieza: se asegura de que el observador se desconecte si el componente se desmonta.
        return () => {
            if (sectionRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(sectionRef.current);
            }
        };
    }, []); // El array vacío asegura que este efecto se ejecute solo una vez, al montar el componente.

    return (
        <section
            ref={sectionRef}
            id={id}
            // Aplica la clase 'is-visible' condicionalmente, lo que dispara la animación CSS.
            className={isVisible ? 'is-visible' : ''}
        >
            {children}
        </section>
    );
};

export default Section;
