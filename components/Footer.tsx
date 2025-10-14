/**
 * @file Footer.tsx
 * @description Componente de pie de página para la aplicación.
 * Muestra el copyright y reutiliza el componente `SocialIcons`.
 *
 * @requires react
 * @requires ./SocialIcons
 */

import React from 'react';
import SocialIcons from './SocialIcons';

const Footer: React.FC = () => {
    return (
        <footer className="bg-black/20 border-t border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                    {/* Texto de copyright */}
                    <p className="text-sm text-text-subtle text-center sm:text-left">
                        &copy; 2024 Your Name Photography. All rights reserved.
                    </p>
                    
                    {/* Reutilización del componente de iconos sociales */}
                    <SocialIcons />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
