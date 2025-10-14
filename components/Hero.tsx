/**
 * @file Hero.tsx
 * @description Componente de la sección "Hero", la primera pantalla que ve el usuario.
 * Muestra una imagen de fondo a pantalla completa, un título principal, un eslogan
 * y botones de llamada a la acción (CTA).
 *
 * @requires react
 * @requires ./Section
 */

import React from 'react';
import Section from './Section';

const Hero: React.FC = () => {
    return (
        // El componente `Section` envuelve esta sección para aplicar las animaciones de scroll.
        <Section id="hero">
            <div className="relative h-screen min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
                
                {/* Capa de superposición oscura para mejorar la legibilidad del texto */}
                <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
                
                {/* Imagen de fondo */}
                <img 
                    src="https://picsum.photos/id/1018/1920/1080" 
                    alt="Mountain landscape" 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Contenido principal del Hero */}
                <div className="relative z-20 container mx-auto px-4">
                    
                    {/* Contenedor del título y subtítulo para la animación de entrada */}
                    <div className="section-title-container">
                        <h1 className="text-4xl sm:text-5xl lg:text-h1 mb-4 text-shadow-lg">Capturando Momentos, Creando Recuerdos</h1>
                        <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 text-text-subtle">Fotografía profesional para bodas, retratos y eventos.</p>
                    </div>
                    
                    {/* Contenedor de los botones CTA para la animación de entrada */}
                    <div className="section-content-container">
                        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                            <a href="#gallery" className="w-full sm:w-auto bg-btn-primary text-white font-bold py-3 px-8 rounded-md hover:bg-btn-primary-hover transition-all duration-300 uppercase tracking-wider text-center">
                                Ver galería
                            </a>
                            <a href="#contact" className="w-full sm:w-auto bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-wider text-center">
                                Solicitar reunión
                            </a>
                            <a href="#about" className="w-full sm:w-auto text-white font-bold py-3 px-8 rounded-md hover:bg-white/10 transition-all duration-300 uppercase tracking-wider text-center">
                                Sobre mí
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Hero;
