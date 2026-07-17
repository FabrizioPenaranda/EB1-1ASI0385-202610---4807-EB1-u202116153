/**
 * GamerZone Store - Lógica de Interacción y Validación de Formulario (IHC)
 * Archivo: js/main.js
 * Descripción: Validación nativa del lado del cliente sin dependencias externas.
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('gamerzone-form');
    const submitBtn = form.querySelector('.btn-submit-form');

    // Mapeo de los elementos del formulario
    const fields = {
        name: {
            input: document.getElementById('user-name'),
            group: document.getElementById('user-name').parentElement,
            validate: (value) => value.trim().length >= 3
        },
        email: {
            input: document.getElementById('user-email'),
            group: document.getElementById('user-email').parentElement,
            validate: (value) => {
                // Expresión regular estándar para validación de formato de correo electrónico
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(value.trim());
            }
        },
        type: {
            input: document.getElementById('query-type'),
            group: document.getElementById('query-type').parentElement,
            validate: (value) => value !== "" && value !== null
        },
        message: {
            input: document.getElementById('user-message'),
            group: document.getElementById('user-message').parentElement,
            validate: (value) => value.trim().length >= 10
        }
    };

    /**
     * Valida un campo específico y actualiza su estado visual en la interfaz (IHC)
     * @param {Object} field - El objeto de configuración del campo definido en el mapa 'fields'
     */
    function validateField(field) {
        const isValueValid = field.validate(field.input.value);
        
        if (isValueValid) {
            // Si es válido, removemos la clase de error de CSS
            field.group.classList.remove('invalid');
        } else {
            // Si es inválido, agregamos la clase que despliega el mensaje de error (HU04 - Escenario 2)
            field.group.classList.add('invalid');
        }
        
        return isValueValid;
    }

    /* ==========================================================================
       EVENTOS EN TIEMPO REAL (Feedback inmediato al usuario)
       ========================================================================== */
    
    // Validar cuando el usuario sale del campo (blur) o cuando cambia su selección
    Object.keys(fields).forEach(key => {
        const field = fields[key];
        
        // El evento 'blur' es ideal en IHC para no interrumpir al usuario mientras escribe
        field.input.addEventListener('blur', () => {
            validateField(field);
        });

        // El evento 'input' o 'change' limpia el error inmediatamente si el usuario ya corrigió el dato
        field.input.addEventListener('input', () => {
            if (field.group.classList.contains('invalid')) {
                validateField(field);
            }
        });
    });


    /* ==========================================================================
       EVENTO DE ENVÍO DEL FORMULARIO
       ========================================================================== */
    form.addEventListener('submit', (event) => {
        // Detener el envío por defecto para procesarlo con nuestra lógica personalizada
        event.preventDefault();

        let isFormValid = true;

        // Validar absolutamente todos los campos antes de proceder
        Object.keys(fields).forEach(key => {
            const isValid = validateField(fields[key]);
            if (!isValid) {
                isFormValid = false;
            }
        });

        // HU04 - Escenario 1: Envío exitoso simulado
        if (isFormValid) {
            // Cambiar visualmente el estado del botón para dar feedback de carga/procesamiento
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando consulta...';
            submitBtn.style.backgroundColor = '#00F0FF';
            submitBtn.style.color = '#0B0E14';

            // Simular una latencia de red de 1.5 segundos antes de completar la acción
            setTimeout(() => {
                submitBtn.textContent = '¡Consulta Enviada con Éxito!';
                submitBtn.style.backgroundColor = '#28a745'; // Verde de éxito temporal
                submitBtn.style.color = '#ffffff';

                // Mostrar confirmación nativa en el navegador
                alert(`¡Gracias por comunicarte con GamerZone Store!\nHemos registrado tu solicitud de perfil "${fields.type.input.value}". Nos pondremos en contacto contigo a la brevedad.`);

                // Resetear el formulario completamente
                form.reset();

                // Restaurar el botón a su estado de diseño original después de unos segundos
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Enviar Consulta';
                    submitBtn.style.backgroundColor = ''; // Retorna a los estilos por defecto del CSS
                    submitBtn.style.color = '';
                }, 3000);

            }, 1500);

        } else {
            // IHC: Enfocar automáticamente el primer campo con error para mejorar la accesibilidad por teclado
            const firstInvalidField = form.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
        }
    });
});