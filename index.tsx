/**
 * @file index.tsx
 * @description Punto de entrada principal para la aplicación React.
 * Este archivo se encarga de renderizar el componente raíz <App /> en el DOM.
 * Utiliza React 19 y las nuevas APIs de `ReactDOM.createRoot`.
 * 
 * @requires react
 * @requires react-dom/client
 * @requires ./App
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// --- Búsqueda del Elemento Raíz ---
// Se busca en el DOM el elemento con el id 'root', que se encuentra en index.html.
// Este elemento servirá como el contenedor principal para toda la aplicación de React.
const rootElement = document.getElementById('root');

// --- Verificación de Seguridad ---
// Si no se encuentra el elemento raíz, se lanza un error para detener la ejecución.
// Esto previene errores inesperados si el HTML no contiene el div requerido.
if (!rootElement) {
    throw new Error("Could not find root element to mount to");
}

// --- Creación del Root de React ---
// Se utiliza `ReactDOM.createRoot` para crear un punto de montaje para la aplicación.
// Esta es la API moderna de React para renderizado concurrente.
const root = ReactDOM.createRoot(rootElement);

// --- Renderizado de la Aplicación ---
// Se renderiza el componente principal <App /> dentro del `root`.
// <React.StrictMode> es un componente que ayuda a detectar problemas potenciales
// en la aplicación durante el desarrollo (no afecta a la build de producción).
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
