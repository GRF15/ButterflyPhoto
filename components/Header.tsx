/**
 * @file Header.tsx
 * @description Componente de encabezado de la página.
 * Incluye el logo, la navegación principal para escritorio, un menú hamburguesa para móviles
 * y los iconos de redes sociales. El header es fijo y tiene efectos de transición al hacer scroll:
 * se vuelve semi-transparente y se oculta al bajar y aparece al subir.
 *
 * @requires react
 * @requires ./SocialIcons
 */

import React, { useState, useEffect } from 'react';
import SocialIcons from './SocialIcons';

// --- Componentes de Iconos SVG ---
// Estos componentes son funciones puras que retornan SVG para los iconos,
// lo que mantiene el JSX principal más limpio.

const CameraIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
        <circle cx="12" cy="13" r="3"></circle>
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


const Header: React.FC = () => {
    // --- Estados del Componente ---
    const [isMenuOpen, setIsMenuOpen] = useState(false);      // Controla la visibilidad del menú móvil.
    const [isScrolled, setIsScrolled] = useState(false);      // Detecta si el usuario ha hecho scroll hacia abajo.
    const [isHidden, setIsHidden] = useState(false);          // Controla si el header debe ocultarse.
    const lastScrollY = React.useRef(0);                      // Almacena la última posición de scroll para detectar la dirección.

    // --- Datos de Navegación ---
    const navLinks = [
        { href: '#gallery', label: 'Galería' },
        { href: '#about', label: 'Sobre Mí' },
        { href: '#contact', label: 'Contacto' },
    ];
    
    // --- Efecto para el Comportamiento de Scroll ---
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            // Aplica fondo al header si el scroll supera los 50px.
            setIsScrolled(currentScrollY > 50);
            
            // Oculta el header al hacer scroll hacia abajo y lo muestra al subir.
            if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                setIsHidden(true); // Scrolling down
            } else {
                setIsHidden(false); // Scrolling up
            }
            // Actualiza la última posición de scroll.
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // --- Efecto para Bloquear el Scroll del Body ---
    // Cuando el menú móvil está abierto, se evita que el contenido de la página se desplace.
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        // Función de limpieza para restaurar el scroll al desmontar el componente.
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);

    // --- Manejadores de Eventos del Menú ---
    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <>
            {/* Contenedor principal del header */}
            <header className={`
                fixed top-0 z-50 w-full transition-all duration-300 ease-in-out
                ${isScrolled ? 'bg-background-dark/80 backdrop-blur-sm border-b border-white/10' : ''}
                ${isHidden ? '-translate-y-full' : 'translate-y-0'}
            `}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16' : 'h-20'}`}>
                        {/* Logo y título */}
                        <a href="#hero" onClick={closeMenu} className="flex items-center space-x-2 text-xl sm:text-2xl font-bold text-text-dark hover:text-secondary transition-colors duration-300 z-10">
                            <CameraIcon />
                            <span>PHOTO FOLIO</span>
                        </a>
                        
                        {/* Navegación para Escritorio (oculta en móviles) */}
                        <div className={`hidden md:flex items-center space-x-6 transition-all duration-300 ${isScrolled && isHidden ? 'opacity-0' : 'opacity-100'}`}>
                            <nav className="flex items-center space-x-8">
                                {navLinks.map((link) => (
                                    <a key={link.href} href={link.href} className="text-sm font-medium uppercase tracking-wider text-text-dark hover:text-secondary transition-colors duration-300">
                                        {link.label}
                                    </a>
                                ))}
                            </nav>
                            <div className="border-l border-white/20 h-6"></div>
                            <SocialIcons />
                        </div>

                        {/* Botón del Menú Móvil (visible solo en móviles) */}
                        <div className="md:hidden">
                            <button onClick={toggleMenu} className="text-text-dark p-2" aria-label="Toggle menu">
                                {isMenuOpen ? <XIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Panel del Menú Móvil */}
            <div className={`
                fixed inset-0 z-40 bg-background-dark/95 backdrop-blur-lg pt-20 
                transition-all duration-300 ease-in-out md:hidden
                ${isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}
            `}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col h-full items-center text-center">
                    <nav className="flex flex-col items-center space-y-8">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} onClick={closeMenu} className="text-2xl font-medium uppercase tracking-wider text-text-dark hover:text-secondary transition-colors duration-300">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <div className="mt-16 pt-8 border-t border-white/20 flex justify-center">
                        <SocialIcons />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
