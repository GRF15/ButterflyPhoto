/**
 * @file SocialIcons.tsx
 * @description Un componente reutilizable que muestra una lista de iconos de redes sociales.
 * Los datos de los enlaces se gestionan localmente en un array para facilitar su modificación.
 *
 * @requires react
 */

import React from 'react';

// --- Componentes de Iconos SVG ---
// Definidos localmente para simplicidad. En un proyecto más grande, podrían estar en su propio archivo.
const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);

const GmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
);


// --- Datos de los Enlaces Sociales ---
// Un array de objetos que contiene la información para cada red social.
const socialLinks = [
    { name: 'Instagram', href: 'https://instagram.com', icon: <InstagramIcon /> },
    { name: 'Facebook', href: 'https://facebook.com', icon: <FacebookIcon /> },
    { name: 'Gmail', href: 'mailto:contacto@photofolio.com?subject=Consulta%20sobre%20servicios%20de%20fotograf%C3%ADa&body=Hola,%20me%20gustar%C3%ADa%20consultar%20sobre%20tus%20servicios%20de%20fotograf%C3%ADa.%20Estoy%20interesado/a%20en...', icon: <GmailIcon /> },
];

const SocialIcons: React.FC = () => {
    return (
        <div className="flex items-center space-x-4">
            {/* Itera sobre el array `socialLinks` para renderizar cada icono y enlace */}
            {socialLinks.map((social) => (
                <a
                    key={social.name}
                    href={social.href}
                    target="_blank" // Abre el enlace en una nueva pestaña.
                    rel="noopener noreferrer" // Mejora de seguridad para enlaces `target="_blank"`.
                    aria-label={social.name} // Mejora de accesibilidad.
                    className="text-text-subtle hover:text-secondary transition-colors duration-300"
                >
                    {social.icon}
                </a>
            ))}
        </div>
    );
};

export default SocialIcons;