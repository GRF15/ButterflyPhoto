/**
 * @file About.tsx
 * @description Componente de la sección "Sobre Mí".
 * Muestra una imagen del fotógrafo y un texto descriptivo en un diseño de dos columnas.
 *
 * @requires react
 * @requires ./Section
 */

import React from 'react';
import Section from './Section';

const About: React.FC = () => {
    return (
        // Enuelto en `Section` para las animaciones de scroll.
        <Section id="about">
            <div className="bg-black/20 py-large">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-medium">
                        
                        {/* Columna de la Imagen */}
                        <div className="md:w-1/2 section-content-container">
                            <img 
                                src="https://picsum.photos/id/219/800/800" 
                                alt="Photographer portrait" 
                                className="rounded-lg shadow-medium w-full max-w-md mx-auto"
                            />
                        </div>

                        {/* Columna del Texto */}
                        <div className="md:w-1/2 text-center md:text-left">
                            {/* Contenedor del título para animación escalonada */}
                            <div className="section-title-container">
                                <h2 className="text-h2 mb-4">Sobre Mí</h2>
                            </div>
                            
                            {/* Contenedor del contenido para animación escalonada */}
                            <div className="section-content-container">
                                <p className="text-text-subtle mb-4">
                                    Soy un fotógrafo apasionado con más de 10 años de experiencia capturando la belleza en momentos fugaces. Mi trabajo es mi pasión, y me esfuerzo por crear imágenes que no solo se vean hermosas, sino que también cuenten una historia y evoquen emociones.
                                </p>
                                <p className="text-text-subtle mb-8">
                                    Especializado en retratos, paisajes y fotografía de eventos, mi objetivo es siempre superar las expectativas de mis clientes, entregando un trabajo de alta calidad con un toque personal y creativo.
                                </p>
                                <a href="#contact" className="bg-btn-primary text-white font-bold py-3 px-8 rounded-md hover:bg-btn-primary-hover transition-all duration-300 uppercase tracking-wider">
                                    Hablemos
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
