/**
 * @file CountryCodePicker.tsx
 * @description Un componente de selector de prefijo de país, con banderas y búsqueda.
 * Es reutilizable y gestiona su propio estado interno para la apertura/cierre y el filtrado.
 *
 * @requires react
 * @requires ../data/countries
 */
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { countries, Country } from '../data/countries';

// --- Props para el componente ---
interface CountryCodePickerProps {
    value: string; // El código de marcación seleccionado (ej: "+1")
    onChange: (value: string) => void; // Función callback para notificar el cambio
}

// --- Componente de Icono para el Chevron (flecha abajo) ---
const ChevronDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m6 9 6 6 6-6" />
    </svg>
);

const CountryCodePicker: React.FC<CountryCodePickerProps> = ({ value, onChange }) => {
    // --- Estados del Componente ---
    const [isOpen, setIsOpen] = useState(false); // Controla si el desplegable está visible.
    const [searchTerm, setSearchTerm] = useState(''); // Almacena el texto de búsqueda.
    const pickerRef = useRef<HTMLDivElement>(null); // Ref para el contenedor principal.
    const searchInputRef = useRef<HTMLInputElement>(null); // Ref para el input de búsqueda.

    // --- Lógica para Cerrar el Desplegable ---
    // Cierra el selector si el usuario hace clic fuera de él.
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // --- Efecto para Enfocar el Input de Búsqueda ---
    // Cuando el desplegable se abre, se enfoca automáticamente el campo de búsqueda.
    useEffect(() => {
        if (isOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isOpen]);

    // --- Memorización de Datos ---
    // `useMemo` se usa para optimizar el rendimiento, evitando recalcular en cada render.
    
    // Encuentra el objeto del país actualmente seleccionado a partir de `value`.
    const selectedCountry = useMemo(() => countries.find(c => c.dial_code === value) || countries[0], [value]);

    // Filtra la lista de países basándose en el término de búsqueda.
    const filteredCountries = useMemo(() => {
        const lowercasedFilter = searchTerm.toLowerCase();
        return countries.filter(country =>
            country.name.toLowerCase().includes(lowercasedFilter) ||
            country.dial_code.includes(lowercasedFilter)
        );
    }, [searchTerm]);

    // --- Manejadores de Eventos ---

    // Alterna la visibilidad del desplegable.
    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    // Actualiza el estado del término de búsqueda.
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    // Se llama cuando un usuario selecciona un país de la lista.
    const handleCountrySelect = (country: Country) => {
        onChange(country.dial_code); // Llama al callback del padre.
        setIsOpen(false); // Cierra el desplegable.
        setSearchTerm(''); // Limpia la búsqueda.
    };

    return (
        <div className="relative" ref={pickerRef}>
            {/* Botón principal que muestra la selección actual y abre el desplegable */}
            <button
                type="button"
                onClick={handleToggle}
                className="flex items-center justify-between w-28 p-3 bg-white/10 rounded-l-md border-t border-l border-b border-white/20 focus:outline-none focus:ring-2 focus:ring-secondary"
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <span className="text-xl">{selectedCountry.flag}</span>
                <span className="text-sm">{selectedCountry.dial_code}</span>
                <ChevronDownIcon />
            </button>

            {/* Desplegable con la lista de países y el buscador */}
            {isOpen && (
                <div className="absolute z-10 bottom-full mb-2 w-72 bg-background-dark border border-white/20 rounded-md shadow-lg">
                    {/* Campo de búsqueda */}
                    <div className="p-2">
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Buscar país..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            className="w-full p-2 bg-white/10 rounded-md border border-white/20 focus:outline-none focus:ring-1 focus:ring-secondary"
                        />
                    </div>
                    {/* Lista de países (scrollable) */}
                    <ul
                        className="max-h-60 overflow-y-auto"
                        role="listbox"
                    >
                        {filteredCountries.map(country => (
                            <li
                                key={country.code}
                                onClick={() => handleCountrySelect(country)}
                                className="flex items-center justify-between p-2 hover:bg-white/10 cursor-pointer"
                                role="option"
                                aria-selected={country.dial_code === value}
                            >
                                <div className="flex items-center gap-2">
                                     <span className="text-xl">{country.flag}</span>
                                     <span className="text-sm truncate">{country.name}</span>
                                </div>
                                <span className="text-sm text-text-subtle">{country.dial_code}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default CountryCodePicker;
