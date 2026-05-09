/**
 * Configura navegación suave a anclas en la misma página
 * @param {Object} options - Opciones de configuración
 * @param {number} [options.defaultOffset=0] - Offset predeterminado en píxeles
 * @param {number} [options.duration=800] - Duración de la animación en milisegundos
 * @param {string} [options.easing='easeInOutQuad'] - Función de easing para la animación
 */
function smoothAnchorNavigation(options = {}) {
    // Configuración por defecto
    const config = {
    defaultOffset: options.defaultOffset || 0,
    duration: options.duration || 800,
    easing: options.easing || 'easeInOutQuad',
    customOffsets: {}
    };

    // Funciones de easing
    const easingFunctions = {
    // Función ease-in-out (cuadrática) - suave al inicio y al final
    easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    },
    // Función ease-in-out (cúbica) - más pronunciada que la cuadrática
    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    },
    // Otras funciones por si se necesitan
    linear(t) {
        return t;
    },
    easeInQuad(t) {
        return t * t;
    },
    easeOutQuad(t) {
        return t * (2 - t);
    }
    };

    // Obtener la función de easing
    const ease = easingFunctions[config.easing] || easingFunctions.easeInOutQuad;

    /**
     * Establece un offset personalizado para un elemento específico
     * @param {string} elementId - ID del elemento destino
     * @param {number} offset - Offset en píxeles
     */
    function setOffset(elementId, offset) {
        config.customOffsets[elementId] = offset;
    }

    /**
     * Animación de scroll suave
     * @param {number} start - Posición inicial del scroll
     * @param {number} to - Posición destino del scroll
     * @param {number} duration - Duración de la animación
     */
    function smoothScroll(start, to, duration) {
        const change = to - start;
        const startTime = performance.now();
        let isAnimating = true;

        function animateScroll(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        const easedProgress = ease(progress);
        
        window.scrollTo({
            top: start + (change * easedProgress),
            behavior: 'instant' // Usamos 'instant' porque ya manejamos la animación
        });
        
        if (progress < 1 && isAnimating) {
            requestAnimationFrame(animateScroll);
        }
        }

        requestAnimationFrame(animateScroll);

        // Detener la animación si el usuario hace scroll manualmente
        function stopAnimation() {
        isAnimating = false;
        window.removeEventListener('wheel', stopAnimation);
        window.removeEventListener('touchmove', stopAnimation);
        window.removeEventListener('keydown', stopAnimationOnKey);
        }

        function stopAnimationOnKey(e) {
        // Detener si se presionan teclas de navegación (flechas, page up/down, space)
        if ([32, 33, 34, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
            stopAnimation();
        }
        }

        window.addEventListener('wheel', stopAnimation, { passive: true });
        window.addEventListener('touchmove', stopAnimation, { passive: true });
        window.addEventListener('keydown', stopAnimationOnKey);
    }

    /**
     * Maneja el clic en los enlaces
     * @param {Event} e - Evento de clic
     */
    function handleClick(e) {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;

        const href = link.getAttribute('href');
        if (href === '#') {
        e.preventDefault();
        return;
        }

        const targetId = href.substring(1);
        if (!targetId) return;

        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;

        e.preventDefault();

        // Calcular posición destino con offset
        const targetRect = targetElement.getBoundingClientRect();
        const targetOffset = config.customOffsets[targetId] || config.defaultOffset;
        const targetPosition = window.pageYOffset + targetRect.top - targetOffset;

        // Iniciar animación con ease-in-out
        smoothScroll(window.pageYOffset, targetPosition, config.duration);

        // Actualizar URL sin recargar la página
        history.pushState(null, null, href);
    }

    // Evento para manejar clics
    document.addEventListener('click', handleClick);

    // Evento para manejar cambios en el historial (navegación adelante/atrás)
    window.addEventListener('popstate', function(e) {
        const hash = window.location.hash;
        if (!hash) return;

        const targetId = hash.substring(1);
        const targetElement = document.getElementById(targetId);
        if (!targetElement) return;

        const targetRect = targetElement.getBoundingClientRect();
        const targetOffset = config.customOffsets[targetId] || config.defaultOffset;
        const targetPosition = window.pageYOffset + targetRect.top - targetOffset;

        smoothScroll(window.pageYOffset, targetPosition, config.duration);
    });

    // API pública
    return {
        setOffset,
        updateConfig(newOptions) {
        Object.assign(config, newOptions);
        // Actualizar la función de easing si cambió
        if (newOptions.easing) {
            ease = easingFunctions[newOptions.easing] || easingFunctions.easeInOutQuad;
        }
        },
        // Método para obtener la configuración actual
        getConfig() {
        return {...config};
        }
    };
}

// Uso básico:
const smoothNav = smoothAnchorNavigation({
  defaultOffset: 100, // 50px de offset por defecto
  duration: 1200, // 1.2 segundos de duración
  easing: 'easeInOutCubic' // Una variante más pronunciada de ease-in-out
});

// Para establecer un offset personalizado para un elemento específico:
smoothNav.setOffset('ceremonia', 100); // 100px de offset para el elemento con id "seccion2"