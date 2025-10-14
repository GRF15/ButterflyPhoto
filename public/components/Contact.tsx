/**
 * @file Contact.tsx
 * @description Componente de la sección de contacto.
 * Incluye un formulario avanzado con validación de cliente robusta para todos los campos.
 * Proporciona feedback visual inmediato (mensajes de error, bordes resaltados) y
 * gestiona el estado del formulario para mostrar mensajes de éxito o error.
 *
 * @requires react
 * @requires ./Section
 * @requires ../data/countries
 * @requires ./CountryCodePicker
 */

import React, { useState, ChangeEvent, FormEvent } from 'react';
import Section from './Section';
import CountryCodePicker from './CountryCodePicker';
import { countries } from '../data/countries';

// --- Tipo para los datos del formulario ---
// Define la estructura del objeto que almacena los valores de los inputs.
interface FormData {
    name: string;
    email: string;
    countryCode: string;
    phone: string;
    message: string;
}

// --- Tipo para los errores de validación ---
// Define la estructura del objeto que almacena los mensajes de error.
// Se usa `Partial` porque no todos los campos tendrán un error al mismo tiempo.
type FormErrors = Partial<Record<keyof FormData, string>>;


const Contact: React.FC = () => {
    // --- Estados del Componente ---

    // Estado para los datos del formulario.
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        countryCode: '+1', // Default a Estados Unidos
        phone: '',
        message: ''
    });

    // Estado para los errores de validación.
    const [errors, setErrors] = useState<FormErrors>({});

    // Estado para el mensaje de feedback después de enviar (éxito/error).
    const [submitStatus, setSubmitStatus] = useState<{ message: string; type: 'success' | 'error' | null }>({ message: '', type: null });
    
    // Estado para controlar si el formulario se está enviando.
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * @function validate
     * @description Valida todos los campos del formulario según un conjunto de reglas.
     * @returns {boolean} - `true` si todos los campos son válidos, de lo contrario `false`.
     */
    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        let isValid = true;

        // Regla 1: Validación del nombre
        // - Es obligatorio.
        // - Debe tener al menos 2 caracteres.
        // - Solo puede contener letras y espacios.
        if (!formData.name.trim()) {
            newErrors.name = 'El nombre es obligatorio.';
            isValid = false;
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'El nombre debe tener al menos 2 caracteres.';
            isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
            newErrors.name = 'El nombre solo puede contener letras y espacios.';
            isValid = false;
        }

        // Regla 2: Validación del email
        // - Es obligatorio.
        // - Debe tener un formato de email válido.
        if (!formData.email.trim()) {
            newErrors.email = 'El email es obligatorio.';
            isValid = false;
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'El formato del email no es válido.';
            isValid = false;
        }

        // Regla 3: Validación del teléfono
        // - Es obligatorio y su longitud se valida según el país seleccionado.
        const selectedCountry = countries.find(c => c.dial_code === formData.countryCode);
        const minLength = selectedCountry?.minLength ?? 7;
        const maxLength = selectedCountry?.maxLength ?? 15;

        if (!formData.phone.trim()) {
            newErrors.phone = 'El número de teléfono es obligatorio.';
            isValid = false;
        } else if (!/^\d+$/.test(formData.phone.trim())) {
            newErrors.phone = 'El teléfono solo debe contener números.';
            isValid = false;
        } else if (formData.phone.trim().length < minLength) {
            newErrors.phone = `Debe tener al menos ${minLength} dígitos para ${selectedCountry?.name || ''}.`;
            isValid = false;
        } else if (formData.phone.trim().length > maxLength) {
            newErrors.phone = `No puede exceder los ${maxLength} dígitos para ${selectedCountry?.name || ''}.`;
            isValid = false;
        }


        // Regla 4: Validación del mensaje
        // - Es obligatorio.
        // - Debe tener al menos 10 caracteres.
        // - No puede exceder los 200 caracteres.
        if (!formData.message.trim()) {
            newErrors.message = 'El mensaje es obligatorio.';
            isValid = false;
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'El mensaje debe tener al menos 10 caracteres.';
            isValid = false;
        } else if (formData.message.length > 200) {
            newErrors.message = 'El mensaje no puede exceder los 200 caracteres.';
            isValid = false;
        }


        // Actualiza el estado de errores y devuelve el resultado de la validación.
        setErrors(newErrors);
        return isValid;
    };

    // --- Manejador de Cambios en los Inputs ---
    // Se llama cada vez que el usuario escribe en un campo del formulario.
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        // --- Filtrado de entrada para el campo de teléfono ---
        // Si el campo es 'phone', solo se permiten números.
        // La regex /^\d*$/ comprueba que el valor contenga solo dígitos (0-9) o esté vacío.
        // Esto previene que el usuario ingrese letras o símbolos.
        if (name === 'phone' && !/^\d*$/.test(value)) {
            return; // Si no es un número, no se actualiza el estado y se ignora la entrada.
        }

        // Actualiza el estado del formulario con el nuevo valor.
        setFormData(prev => ({ ...prev, [name]: value }));
        
        // Limpia el error del campo en cuanto el usuario empieza a corregirlo,
        // proporcionando feedback en tiempo real.
        if (errors[name as keyof FormData]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // --- Manejador de Cambio para el Selector de País ---
    const handleCountryChange = (countryCode: string) => {
        setFormData(prev => ({ ...prev, countryCode, phone: '' })); // Resetea el teléfono
        if (errors.phone) {
            setErrors(prev => ({ ...prev, phone: '' }));
        }
    };

    // --- Manejador del Envío del Formulario ---
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Evita que la página se recargue.
        setSubmitStatus({ message: '', type: null }); // Limpia el estado de envío anterior.

        // Si la validación falla, detiene el proceso de envío.
        if (!validate()) {
            return;
        }

        setIsSubmitting(true);

        // --- Simulación de Envío a un Servidor ---
        console.log('Formulario enviado:', {
            ...formData,
            fullPhone: `${formData.countryCode}${formData.phone}`
        });
        
        setTimeout(() => {
            setSubmitStatus({ message: 'Gracias por tu mensaje. ¡Me pondré en contacto contigo pronto!', type: 'success' });
            setIsSubmitting(false);
            setFormData({ name: '', email: '', countryCode: '+1', phone: '', message: '' });
            setTimeout(() => setSubmitStatus({ message: '', type: null }), 5000);
        }, 1500);
    };
    
    /**
     * @function getMessageClasses
     * @description Devuelve las clases CSS para el banner de estado del envío.
     * @returns {string} - Clases de Tailwind CSS.
     */
    const getMessageClasses = () => {
        let baseClasses = 'text-center p-3 mb-4 rounded-md transition-all duration-300 ease-in-out overflow-hidden';
        if (!submitStatus.message) {
            return `${baseClasses} opacity-0 max-h-0 p-0 mb-0`;
        }
        let typeClasses = submitStatus.type === 'success' 
            ? 'bg-green-500/20 text-green-300' 
            : 'bg-red-500/20 text-red-300';
        return `${baseClasses} opacity-100 max-h-20 ${typeClasses}`;
    };

    return (
        <Section id="contact">
            <div className="bg-background-dark py-large">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-medium section-title-container">
                        <h2 className="text-h2 mb-4">Solicitar Reunión</h2>
                        <p className="max-w-2xl mx-auto text-text-subtle">¿Tienes un proyecto en mente? ¡Me encantaría saber de él! Rellena el formulario y empecemos a crear algo increíble juntos.</p>
                    </div>
                    
                    <div className="max-w-2xl mx-auto section-content-container">
                        <div className={getMessageClasses()}>
                            {submitStatus.message}
                        </div>
                        
                        <div className="bg-black/20 p-6 sm:p-8 rounded-lg shadow-medium">
                            <form onSubmit={handleSubmit} noValidate className="space-y-6">
                                {/* Campo Nombre */}
                                <div>
                                    <label htmlFor="name" className="sr-only">Tu Nombre</label>
                                    <input id="name" name="name" type="text" placeholder="Tu Nombre" value={formData.name} onChange={handleChange} aria-required="true" aria-invalid={!!errors.name} aria-describedby="name-error" 
                                        className={`w-full p-3 bg-white/10 rounded-md border focus:outline-none focus:ring-2 focus:ring-secondary ${errors.name ? 'border-red-400' : 'border-white/20'}`} />
                                    {errors.name && <p id="name-error" className="text-red-400 text-sm mt-1">{errors.name}</p>}
                                </div>
                                
                                {/* Campo Email */}
                                <div>
                                    <label htmlFor="email" className="sr-only">Tu Email</label>
                                    <input id="email" name="email" type="email" placeholder="Tu Email" value={formData.email} onChange={handleChange} aria-required="true" aria-invalid={!!errors.email} aria-describedby="email-error" 
                                        className={`w-full p-3 bg-white/10 rounded-md border focus:outline-none focus:ring-2 focus:ring-secondary ${errors.email ? 'border-red-400' : 'border-white/20'}`} />
                                    {errors.email && <p id="email-error" className="text-red-400 text-sm mt-1">{errors.email}</p>}
                                </div>

                                {/* Campo Teléfono con Selector de Prefijo */}
                                <div>
                                    <label htmlFor="phone" className="sr-only">Tu Teléfono</label>
                                    <div className="flex">
                                        <CountryCodePicker
                                            value={formData.countryCode}
                                            onChange={handleCountryChange}
                                        />
                                        <input id="phone" name="phone" type="tel" placeholder="Número de Teléfono" value={formData.phone} onChange={handleChange} aria-required="true" aria-invalid={!!errors.phone} aria-describedby="phone-error" 
                                            className={`w-full p-3 bg-white/10 rounded-r-md border-t border-r border-b focus:outline-none focus:ring-2 focus:ring-secondary ${errors.phone ? 'border-red-400' : 'border-white/20'}`} />
                                    </div>
                                    {errors.phone && <p id="phone-error" className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                                </div>
                                
                                {/* Campo Mensaje */}
                                <div>
                                    <label htmlFor="message" className="sr-only">Tu Mensaje</label>
                                    <textarea 
                                        id="message" 
                                        name="message" 
                                        placeholder="Cuéntame sobre tu proyecto..." 
                                        rows={4} 
                                        value={formData.message} 
                                        onChange={handleChange} 
                                        maxLength={200}
                                        aria-required="true" 
                                        aria-invalid={!!errors.message} 
                                        aria-describedby="message-error" 
                                        className={`w-full p-3 bg-white/10 rounded-md border focus:outline-none focus:ring-2 focus:ring-secondary ${errors.message ? 'border-red-400' : 'border-white/20'}`}
                                    ></textarea>
                                    <div className="flex justify-between items-center mt-1">
                                        <div>
                                            {errors.message && <p id="message-error" className="text-red-400 text-sm">{errors.message}</p>}
                                        </div>
                                        <p className={`text-sm ml-auto ${formData.message.length > 200 ? 'text-red-400' : 'text-text-subtle'}`}>
                                            {formData.message.length}/200
                                        </p>
                                    </div>
                                </div>
                                
                                {/* Botón de Envío */}
                                <button type="submit" disabled={isSubmitting} className="w-full bg-btn-primary text-white font-bold py-3 px-8 rounded-md hover:bg-btn-primary-hover transition-all duration-300 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed">
                                    {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default Contact;