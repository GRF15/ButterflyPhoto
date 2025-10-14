# Photo Folio - Professional Photographer Portfolio

A sleek, modern, and fully responsive single-page portfolio website designed for professional photographers. It showcases stunning work through an interactive 3D carousel, a lazy-loading image gallery, and elegant scroll-triggered animations.

![Photo Folio Screenshot](https://picsum.photos/id/1018/1200/630)

---

## ✨ Features Principales

- **🎨 Diseño Moderno y Elegante:** Interfaz limpia y centrada en el contenido visual para destacar la calidad de las fotografías.
- **📱 Totalmente Responsivo:** Adaptado para una visualización perfecta en cualquier dispositivo, desde móviles hasta ordenadores de escritorio.
- **🎠 Carrusel 3D Interactivo:** Una sección de "Destacados" con un carrusel 3D navegable con ratón, gestos táctiles y teclado. Incluye un sutil efecto de inclinación (tilt) en la tarjeta activa.
- **🖼️ Galería con Carga Diferida (Lazy Loading):** Galería de imágenes optimizada para un alto rendimiento. Las imágenes se cargan a medida que el usuario se desplaza, mejorando la velocidad de carga inicial.
- **💡 Modal de Visualización de Imágenes:** Al hacer clic en una imagen de la galería, se abre un modal para verla en alta resolución sin salir de la página.
- **🚀 Animaciones Suaves al Desplazarse:** Las secciones y sus contenidos aparecen con elegantes animaciones de entrada a medida que se hacen visibles en la pantalla.
- **🔝 Botón "Volver Arriba":** Facilita la navegación de regreso al inicio de la página.
- **📞 Formulario de Contacto Avanzado:**
    - **Validación Robusta:** Todos los campos (nombre, email, teléfono, mensaje) son obligatorios y se validan en el lado del cliente con reglas estrictas para una experiencia de usuario fluida y segura.
    - **Selector de Prefijo Internacional:** Campo de teléfono con un selector de prefijo de país fácil de usar, que incluye banderas y un buscador para encontrar rápidamente el código correcto.
    - **Feedback Visual Instantáneo:** Mensajes de error claros y estilizados aparecen junto a cada campo. Los campos con errores resaltan su borde en color rojo para una fácil identificación.
- **SEO Optimizado:** Incluye metaetiquetas relevantes para mejorar el posicionamiento en buscadores.

---

## 🛠️ Tecnologías Utilizadas

- **[React](https://reactjs.org/):** Biblioteca principal para construir la interfaz de usuario.
- **[TypeScript](https://www.typescriptlang.org/):** Para añadir tipado estático y mejorar la robustez del código.
- **[Tailwind CSS](https://tailwindcss.com/):** Framework CSS "utility-first" para un diseño rápido y personalizable.
- **HTML5 & CSS3:** Para la estructura y estilos base, incluyendo animaciones personalizadas.

---

## 🚀 Instalación y Ejecución

Para poner en marcha este proyecto en tu entorno local, sigue estos pasos:

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/photo-folio.git
    cd photo-folio
    ```

2.  **Instala las dependencias:**
    El proyecto utiliza un `importmap` para gestionar las dependencias de React, por lo que no es necesario un gestor de paquetes como npm o yarn para las librerías principales. Simplemente necesitas un servidor local para servir los archivos.

3.  **Ejecuta el proyecto:**
    Puedes usar cualquier servidor de desarrollo local. Una opción sencilla es la extensión **Live Server** para Visual Studio Code.
    -   Haz clic derecho sobre el archivo `index.html`.
    -   Selecciona "Open with Live Server".
    -   El proyecto se abrirá automáticamente en tu navegador predeterminado.

---

## 📂 Estructura de Carpetas y Archivos

El proyecto está organizado de manera modular para facilitar su mantenimiento y escalabilidad.

```
/
├── components/               # Contiene todos los componentes reutilizables de React.
│   ├── About.tsx             # Sección "Sobre Mí".
│   ├── Contact.tsx           # Formulario y datos de contacto.
│   ├── CountryCodePicker.tsx # Selector de prefijo de país.
│   ├── FeaturedCarousel.tsx  # Carrusel 3D interactivo.
│   ├── Footer.tsx            # Pie de página.
│   ├── Gallery.tsx           # Contenedor principal de la galería.
│   ├── GalleryImage.tsx      # Componente individual de imagen para la galería (con lazy loading).
│   ├── Header.tsx            # Encabezado con navegación y menú móvil.
│   ├── Hero.tsx              # Sección principal de bienvenida.
│   ├── Modal.tsx             # Modal para visualizar imágenes.
│   ├── ScrollToTopButton.tsx # Botón para volver al inicio.
│   ├── Section.tsx           # Componente HOC para animaciones de scroll.
│   └── SocialIcons.tsx       # Iconos de redes sociales.
│
├── data/                     # Contiene datos estáticos como listas.
│   └── countries.ts          # Lista de países con códigos y banderas.
│
├── constants.ts              # Almacena datos estáticos (imágenes del carrusel y galería).
├── types.ts                  # Define las interfaces de TypeScript usadas en el proyecto.
├── App.tsx                   # Componente principal que organiza la estructura de la página.
├── index.html                # Punto de entrada HTML de la aplicación.
├── index.tsx                 # Punto de entrada de React, donde se monta la aplicación.
├── metadata.json             # Metadatos del proyecto.
└── README.md                 # Este archivo.
```

---

## 🎨 Decisiones de Diseño y Accesibilidad

- **Formulario Centrado:** Se eliminó la información de contacto estática de la sección de contacto para enfocar al usuario en una única llamada a la acción: rellenar el formulario. Esto simplifica la interfaz y centraliza las solicitudes.
- **Accesibilidad del Selector de País:** El componente `CountryCodePicker` utiliza atributos `aria` para indicar su estado y roles semánticos para ser compatible con lectores de pantalla. El campo de búsqueda facilita la navegación a usuarios que no pueden usar un ratón fácilmente.
- **Feedback Visual:** La validación de campos proporciona feedback inmediato y claro, utilizando colores (rojo para errores) y texto descriptivo para guiar al usuario, cumpliendo con las pautas de accesibilidad de no depender únicamente del color.

---

## ✅ Lógica de Validación del Formulario

El formulario de contacto está diseñado para ser robusto y fácil de usar, con validación completa del lado del cliente para asegurar que los datos recibidos son correctos.

### Reglas de Validación

Se aplican las siguientes reglas antes de permitir el envío del formulario:

-   **Nombre:**
    -   Es obligatorio.
    -   Debe tener una longitud mínima de 2 caracteres.
    -   Solo puede contener letras y espacios (sin números ni símbolos especiales).

-   **Correo Electrónico:**
    -   Es obligatorio.
    -   Debe ser una dirección de correo electrónico con un formato válido (e.g., `usuario@dominio.com`).

-   **Número de Teléfono:**
    -   Es obligatorio.
    -   Debe contener únicamente dígitos numéricos.
    -   La longitud del número se valida dinámicamente según el país seleccionado. Por ejemplo, un número de España (+34) debe tener 9 dígitos, mientras que uno de EE. UU. (+1) debe tener 10. Se mostrará un error si la longitud no es la correcta para el prefijo elegido.

-   **Mensaje:**
    -   Es obligatorio.
    -   Debe tener una longitud mínima de 10 caracteres.
    -   No puede exceder los 200 caracteres.
    -   No puede consistir únicamente en espacios en blanco.

### Comportamiento y Feedback al Usuario

-   **Validación en Envío:** La validación principal se ejecuta cuando el usuario intenta enviar el formulario.
-   **Feedback Visual Inmediato:**
    -   Si un campo no cumple con las reglas, su borde se resalta en color rojo.
    -   Un mensaje de error claro y descriptivo aparece directamente debajo del campo correspondiente.
    -   Un contador de caracteres en tiempo real (`15/200`) guía al usuario en el campo de mensaje.
-   **Corrección de Errores:** En cuanto el usuario comienza a escribir en un campo con error, el mensaje de error desaparece, proporcionando una experiencia fluida.
-   **Notificaciones de Estado:** Tras el envío, se muestra un mensaje claro de "éxito" o "error" en la parte superior del formulario.

### Accesibilidad

-   Se utilizan los atributos `aria-invalid` y `aria-describedby` para asociar los campos de entrada con sus respectivos mensajes de error, permitiendo que los lectores de pantalla informen al usuario sobre los errores de validación.
-   Todos los campos tienen etiquetas (visualmente ocultas pero accesibles) para una correcta identificación.

### Mantenimiento y Extensibilidad

Toda la lógica de validación está centralizada en la función `validate()` dentro del componente `components/Contact.tsx`. Para modificar o añadir nuevas reglas, simplemente edita esta función. El feedback visual (bordes y mensajes) se actualizará automáticamente.

---

## 🤝 Cómo Contribuir

¡Las contribuciones son bienvenidas! Si deseas mejorar este proyecto, sigue estos pasos:

1.  **Haz un Fork** del repositorio.
2.  **Crea una nueva rama** para tu funcionalidad (`git checkout -b feature/nueva-funcionalidad`).
3.  **Realiza tus cambios** y haz commit (`git commit -m 'Añade nueva funcionalidad'`).
4.  **Haz un Push** a tu rama (`git push origin feature/nueva-funcionalidad`).
5.  **Abre un Pull Request** para que tus cambios puedan ser revisados.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles (si aplica).