/**
 * Main JavaScript File
 * Portfolio de Cristhian Apolo
 * Funcionalidad mínima y limpia
 */

// ============================================
// VARIABLES GLOBALES PARA CAROUSEL
// ============================================
let currentSlideIndex = 0;
let currentProjectSlides = [];

// ============================================
// FUNCIONALIDADES DEL FILTRO DE PROYECTOS
// ============================================

/**
 * Inicializa los filtros de proyectos
 */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const filterValue = btn.getAttribute('data-filter');

            // Remover active de todos los botones
            filterBtns.forEach(b => b.classList.remove('active'));

            // Agregar active al botón clickeado
            btn.classList.add('active');

            // Filtrar proyectos
            filterProjects(filterValue);
        });
    });
}

/**
 * Filtra los proyectos por categoría
 * @param {string} filter - Categoría a filtrar (all, apps, webs)
 */
function filterProjects(filter) {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ============================================
// FUNCIONALIDADES DEL MODAL Y CAROUSEL
// ============================================

/**
 * Abre el modal del proyecto con sus imágenes
 * @param {Event} event - Evento del click
 * @param {string} projectId - ID del proyecto
 */
function openProjectModal(event, projectId) {
    event.preventDefault();

    // Definir imágenes por proyecto
    const projectImages = {
        mcbox: [
            'assets/images/screens-mcbox-1.jpg',
            'assets/images/screens-mcbox-2.jpg',
            'assets/images/screens-mcbox-3.jpg',
            'assets/images/screens-mcbox-4.jpg',
            'assets/images/screens-mcbox-5.jpg',
            'assets/images/screens-mcbox-6.jpg',
            'assets/images/screens-mcbox-7.jpg',
            'assets/images/screens-mcbox-8.jpg'
        ]
    };

    if (projectImages[projectId]) {
        currentProjectSlides = projectImages[projectId];
        currentSlideIndex = 0;

        // Generar slides en el carousel
        generateCarouselSlides();

        // Generar indicadores
        generateCarouselIndicators();

        // Mostrar modal
        const modal = document.getElementById('projectModal');
        modal.classList.add('active');

        // Mostrar primer slide
        showSlide(0);
    }
}

/**
 * Cierra el modal del proyecto
 */
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    currentSlideIndex = 0;
}

/**
 * Genera los slides del carousel dinámicamente
 */
function generateCarouselSlides() {
    const track = document.querySelector('.carousel-track');
    track.innerHTML = '';

    currentProjectSlides.forEach((imageSrc, index) => {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = `Screenshot ${index + 1}`;
        img.className = 'carousel-slide' + (index === 0 ? ' active' : '');
        track.appendChild(img);
    });
}

/**
 * Genera los indicadores del carousel
 */
function generateCarouselIndicators() {
    const indicatorsContainer = document.getElementById('indicators');
    indicatorsContainer.innerHTML = '';

    currentProjectSlides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.onclick = () => showSlide(index);
        indicatorsContainer.appendChild(dot);
    });
}

/**
 * Muestra un slide específico
 * @param {number} index - Índice del slide
 */
function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');

    // Validar índice
    if (index >= currentProjectSlides.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = currentProjectSlides.length - 1;
    } else {
        currentSlideIndex = index;
    }

    // Actualizar visibilidad de slides
    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === currentSlideIndex);
    });

    // Actualizar indicadores
    document.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlideIndex);
    });
}

/**
 * Navega al siguiente slide
 */
function nextSlide() {
    showSlide(currentSlideIndex + 1);
}

/**
 * Navega al slide anterior
 */
function prevSlide() {
    showSlide(currentSlideIndex - 1);
}

/**
 * Cierra el modal al presionar ESC
 */
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeProjectModal();
    }
});

// ============================================
// FUNCIONALIDADES DEL NAVBAR
// ============================================

/**
 * Actualiza el estado activo del navbar según la página actual
 */
function updateActiveNavLink() {
    // Obtener la ruta actual del archivo
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Obtener todos los enlaces del navbar
    const navLinks = document.querySelectorAll('.nav-link');

    // Remover la clase active de todos los enlaces
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Añadir la clase active al enlace correspondiente
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/**
 * Maneja el comportamiento del navbar al hacer scroll
 */
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.borderBottomColor = 'rgba(42, 47, 74, 0.5)';
        } else {
            navbar.style.borderBottomColor = 'var(--color-border)';
        }
    });
}

// ============================================
// MEJORAS DE ACCESIBILIDAD Y UX
// ============================================

/**
 * Añade soporte para navegación por teclado en botones
 */
function enhanceKeyboardNavigation() {
    const buttons = document.querySelectorAll('.btn, .contact-link');

    buttons.forEach(button => {
        button.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                button.click();
            }
        });
    });
}

/**
 * Mejora la experiencia con scroll suave
 */
function smoothScrollLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (event) => {
            event.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// FUNCIONES DE UTILIDAD
// ============================================

/**
 * Valida si un email es válido (básica)
 * @param {string} email - Email a validar
 * @returns {boolean} true si es válido
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Añade un evento de click a los enlaces de contacto para tracking simple
 */
function trackContactLinks() {
    const contactLinks = document.querySelectorAll('.contact-link');

    contactLinks.forEach(link => {
        link.addEventListener('click', () => {
            const href = link.getAttribute('href');
            const contactType = link.textContent.includes('linkedin') ? 'linkedin' :
                link.textContent.includes('github') ? 'github' :
                    link.textContent.includes('@') ? 'email' : 'other';

            // Aquí se podría implementar analytics
            console.log(`Contacto: ${contactType}`);
        });
    });
}

// ============================================
// EFECTOS DE HOVER EN CARDS
// ============================================

/**
 * Añade efectos visuales a las tarjetas de proyectos
 */
function enhanceProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Añade efectos visuales a las tarjetas de tecnologías
 */
function enhanceTechCards() {
    const techCards = document.querySelectorAll('.tech-category');

    techCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Añade efectos visuales a las tarjetas de contacto
 */
function enhanceContactCards() {
    const contactCards = document.querySelectorAll('.contact-item');

    contactCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// ============================================
// DETECCIÓN DE TEMAS Y PREFERENCIAS
// ============================================

/**
 * Detecta y respeta las preferencias de tema del sistema
 */
function detectThemePreference() {
    // En este caso, el sitio está diseñado para modo oscuro
    // Pero se podría expandir para soportar modo claro en el futuro

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.style.colorScheme = 'dark';
    }

    // Escuchar cambios de preferencia de tema
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            document.documentElement.style.colorScheme = e.matches ? 'dark' : 'light';
        });
    }
}

/**
 * Respeta las preferencias de animaciones reducidas
 */
function respectReducedMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.scrollBehavior = 'auto';

        // Remover transiciones si el usuario prefiere movimiento reducido
        const styleElement = document.createElement('style');
        styleElement.textContent = `
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        `;
        document.head.appendChild(styleElement);
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

/**
 * Función principal que inicializa todas las funcionalidades
 */
function init() {
    // Actualizar nav activo
    updateActiveNavLink();

    // Manejo del navbar al hacer scroll
    handleNavbarScroll();

    // Mejorar navegación por teclado
    enhanceKeyboardNavigation();

    // Scroll suave
    smoothScrollLinks();

    // Tracking de contactos
    trackContactLinks();

    // Efectos en cards
    enhanceProjectCards();
    enhanceTechCards();
    enhanceContactCards();

    // Inicializar filtros de proyectos
    initProjectFilters();
    initContactForm();
    initStatsAnimation();

}

// ============================================
// ANIMACIÓN DE ESTADÍSTICAS
// ============================================

/**
 * Inicializa la animación de contadores de estadísticas
 */
function initStatsAnimation() {
    const statsSection = document.querySelector('.about-stats');
    if (!statsSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = document.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    if (!stat.hasAttribute('data-animated')) {
                        animateCounter(stat);
                        stat.setAttribute('data-animated', 'true');
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

/**
 * Anima un contador desde 0 hasta el valor objetivo
 * @param {HTMLElement} element - Elemento con el número a animar
 */
function animateCounter(element) {
    const targetText = element.textContent.trim();
    const target = parseInt(targetText.match(/\d+/)[0]);
    let current = 0;
    const suffix = targetText.replace(/\d+/g, '');
    const increment = Math.ceil(target / 50);
    const duration = 1000;
    const steps = duration / 50;

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(counter);
        } else {
            element.textContent = current + suffix;
        }
    }, duration / steps);
}

// ============================================
// FUNCIONALIDADES DEL FORMULARIO DE CONTACTO
// ============================================

/**
 * Inicializa el formulario de contacto
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        const formMessage = document.getElementById('formMessage');

        // Validación
        if (!name || !email || !subject || !message) {
            showFormMessage('Por favor completa todos los campos', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showFormMessage('Por favor ingresa un email válido', 'error');
            return;
        }

        // Simular envío del formulario
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;

        try {
            // Aquí iría la lógica real de envío (fetch a un backend)
            // Por ahora simulamos un delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            showFormMessage('¡Mensaje enviado con éxito! Te responderé pronto.', 'success');
            contactForm.reset();

            // Limpiar mensaje después de 5 segundos
            setTimeout(() => {
                formMessage.classList.remove('success');
                formMessage.textContent = '';
            }, 5000);

        } catch (error) {
            showFormMessage('Hubo un error al enviar el mensaje. Intenta nuevamente.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}

/**
 * Valida un email
 * @param {string} email - Email a validar
 * @returns {boolean} - True si es válido
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Muestra un mensaje en el formulario
 * @param {string} message - Mensaje a mostrar
 * @param {string} type - Tipo de mensaje ('success' o 'error')
 */
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (!formMessage) return;

    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
}

// Ejecutar cuando el DOM esté completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}