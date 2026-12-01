document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ==========================================================================
       Modo claro / oscuro
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleText = themeToggleBtn ? themeToggleBtn.querySelector('.theme-toggle-text') : null;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme, persist) {
        const isDark = theme === 'dark';
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', isDark ? '#141312' : '#f4f1ea');
        }

        if (themeToggleBtn) {
            themeToggleBtn.setAttribute('aria-pressed', String(isDark));
            themeToggleBtn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
        }
        if (themeToggleText) {
            themeToggleText.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
        }

        if (persist) {
            try {
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
            } catch (err) {
                // Ignorar si el almacenamiento está bloqueado
            }
        }
    }

    const initialTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(initialTheme, false);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentIsDark = document.documentElement.getAttribute('data-theme') === 'dark';
            applyTheme(currentIsDark ? 'light' : 'dark', true);
        });
    }

    /* ==========================================================================
       Menú móvil
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function setMobileMenu(open) {
        if (!mobileMenuToggle || !navMenu) return;
        navMenu.classList.toggle('open', open);
        mobileMenuToggle.classList.toggle('open', open);
        mobileMenuToggle.setAttribute('aria-expanded', String(open));
        mobileMenuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            setMobileMenu(!navMenu.classList.contains('open'));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => setMobileMenu(false));
        });

        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                setMobileMenu(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('open')) {
                setMobileMenu(false);
                mobileMenuToggle.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) setMobileMenu(false);
        });
    }

    /* ==========================================================================
       Cabecera fija y enlace activo
       ========================================================================== */
    const header = document.getElementById('main-header');
    const whatsappFloatBtn = document.getElementById('whatsapp-float-btn');
    const sections = document.querySelectorAll('section[id]');
    let ticking = false;

    function updateOnScroll() {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }

        if (whatsappFloatBtn) {
            whatsappFloatBtn.classList.toggle('is-visible', window.scrollY > 200);
        }

        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + section.offsetHeight) {
                currentSectionId = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateOnScroll);
        }
    }, { passive: true });
    updateOnScroll();

    /* ==========================================================================
       Efecto máquina de escribir
       ========================================================================== */
    const typewriterElement = document.getElementById('typewriter-text');
    const roles = [
        'Ciencias Audiovisuales',
        'Fotografía Profesional',
        'Edición de Video & Postproducción'
    ];

    if (typewriterElement) {
        if (prefersReducedMotion) {
            typewriterElement.textContent = roles[0];
        } else {
            let roleIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function handleTypewriter() {
                const currentRole = roles[roleIndex];

                if (isDeleting) {
                    charIndex -= 1;
                    typewriterElement.textContent = currentRole.substring(0, charIndex);
                } else {
                    charIndex += 1;
                    typewriterElement.textContent = currentRole.substring(0, charIndex);
                }

                let speed = isDeleting ? 45 : 120;

                if (!isDeleting && charIndex === currentRole.length) {
                    isDeleting = true;
                    speed = 2200;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    speed = 500;
                }

                window.setTimeout(handleTypewriter, speed);
            }

            window.setTimeout(handleTypewriter, 900);
        }
    }

    /* ==========================================================================
       Lightbox con gestión de foco
       ========================================================================== */
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    let lightboxTrigger = null;
    let lightboxClearTimer = null;

    function openLightbox(imgSrc, title, trigger) {
        if (!lightboxModal || !lightboxImg || !imgSrc) return;
        if (lightboxClearTimer) {
            window.clearTimeout(lightboxClearTimer);
            lightboxClearTimer = null;
        }
        lightboxTrigger = trigger || null;
        lightboxImg.src = imgSrc;
        lightboxImg.alt = title || 'Vista previa del diseño';
        if (lightboxCaption) lightboxCaption.textContent = title || '';
        lightboxModal.inert = false;
        lightboxModal.classList.add('is-open');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) {
            // Forzar el cálculo de estilos para que el botón ya sea enfocable.
            void lightboxModal.offsetWidth;
            getComputedStyle(lightboxModal).visibility;
            lightboxClose.focus();
            window.requestAnimationFrame(() => {
                if (lightboxModal.classList.contains('is-open')) lightboxClose.focus();
            });
        }
    }

    function closeLightbox() {
        if (!lightboxModal || !lightboxModal.classList.contains('is-open')) return;
        lightboxModal.classList.remove('is-open');
        lightboxModal.setAttribute('aria-hidden', 'true');
        lightboxModal.inert = true;
        document.body.style.overflow = '';
        lightboxClearTimer = window.setTimeout(() => {
            if (!lightboxModal.classList.contains('is-open') && lightboxImg) {
                lightboxImg.src = '';
            }
            lightboxClearTimer = null;
        }, 350);
        if (lightboxTrigger && typeof lightboxTrigger.focus === 'function') {
            lightboxTrigger.focus();
        }
        lightboxTrigger = null;
    }

    document.querySelectorAll('.btn-view-design').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(btn.getAttribute('data-img'), btn.getAttribute('data-title'), btn);
        });
    });

    document.querySelectorAll('.design-image-wrapper').forEach(wrapper => {
        wrapper.addEventListener('click', () => {
            const btn = wrapper.querySelector('.btn-view-design');
            if (!btn) return;
            openLightbox(btn.getAttribute('data-img'), btn.getAttribute('data-title'), btn);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
    }

    /* ==========================================================================
       Visor de publicaciones: modal ligero con páginas WebP pre-renderizadas.
       Los PDF pesados solo se descargan si la persona elige "Abrir PDF completo".
       ========================================================================== */
    const pdfModal = document.getElementById('pdf-modal');
    const pdfImg = document.getElementById('pdf-preview-img');
    const pdfImg2 = document.getElementById('pdf-preview-img-2');
    const pdfPages = document.getElementById('pdf-pages');
    const pdfTitle = document.getElementById('pdf-modal-title');
    const pdfCounter = document.getElementById('pdf-modal-counter');
    const pdfOpenLink = document.getElementById('pdf-open-link');
    const pdfClose = document.getElementById('pdf-modal-close');
    const pdfPrev = document.getElementById('pdf-prev');
    const pdfNext = document.getElementById('pdf-next');
    const compactQuery = window.matchMedia('(max-width: 768px)');

    const pdfCollections = {
        revista: {
            title: 'Revista Epicentro',
            pdf: 'portafolio_files/pdf%20presetaciones/revista%20Epicentro%20.pdf',
            ratio: '900 / 636',
            pages: Array.from({ length: 10 }, (_, i) => `assets/revista-epicentro-${String(i + 1).padStart(2, '0')}.webp`)
        },
        catalogo: {
            title: 'Catálogo Domus',
            pdf: 'portafolio_files/pdf%20presetaciones/catalogo%20domus.pdf.pdf',
            ratio: '952 / 1348',
            spread: true,
            pages: Array.from({ length: 35 }, (_, i) => `assets/catalogo-domus-${String(i + 1).padStart(2, '0')}.webp`)
        },
        'presentacion-genetica': {
            title: 'Presentación: Genética',
            pdf: 'assets/pdfs/presentacion-genetica.pdf',
            ratio: '16 / 9',
            pages: Array.from({ length: 45 }, (_, i) => `assets/presentacion-genetica-${String(i + 1).padStart(2, '0')}.webp`)
        },
        'estado-bolivar': {
            title: 'Estado Bolívar',
            pdf: 'assets/pdfs/estado-bolivar.pdf',
            ratio: '16 / 9',
            pages: Array.from({ length: 24 }, (_, i) => `assets/estado-bolivar-${String(i + 1).padStart(2, '0')}.webp`)
        },
        'peste-porcina': {
            title: 'Peste Porcina y Diarrea Viral Bovina',
            pdf: 'assets/pdfs/peste-porcina-y-dvb.pdf',
            ratio: '16 / 9',
            pages: Array.from({ length: 19 }, (_, i) => `assets/peste-porcina-${String(i + 1).padStart(2, '0')}.webp`)
        }
    };

    let pdfTrigger = null;
    let pdfCollection = null;
    let pdfIndex = 0;

    function useSpread() {
        return Boolean(pdfCollection && pdfCollection.spread && !compactQuery.matches);
    }

    function showPdfPage(index) {
        if (!pdfCollection || !pdfImg) return;
        const total = pdfCollection.pages.length;
        const spread = useSpread();
        const step = spread ? 2 : 1;
        let start = Math.max(0, Math.min(index, total - 1));
        if (spread && start !== total - 1 && start % 2 !== 0) start -= 1;
        pdfIndex = start;

        const showSecond = spread && pdfIndex + 1 < total;
        [pdfImg, pdfImg2].forEach(img => {
            if (img) img.style.aspectRatio = pdfCollection.ratio;
        });

        pdfImg.src = pdfCollection.pages[pdfIndex];
        pdfImg.alt = `${pdfCollection.title}, página ${pdfIndex + 1} de ${total}`;

        if (pdfImg2) {
            if (showSecond) {
                pdfImg2.src = pdfCollection.pages[pdfIndex + 1];
                pdfImg2.alt = `${pdfCollection.title}, página ${pdfIndex + 2} de ${total}`;
                pdfImg2.hidden = false;
            } else {
                pdfImg2.hidden = true;
                pdfImg2.removeAttribute('src');
            }
        }

        if (pdfCounter) {
            pdfCounter.textContent = showSecond
                ? `Páginas ${pdfIndex + 1}–${pdfIndex + 2} de ${total}`
                : `Página ${pdfIndex + 1} de ${total}`;
        }
        if (pdfPrev) pdfPrev.disabled = pdfIndex === 0;
        if (pdfNext) pdfNext.disabled = pdfIndex >= total - 1;
        if (pdfPages) pdfPages.classList.toggle('spread', showSecond);
        if (pdfModal) pdfModal.classList.toggle('is-spread', showSecond);

        // Precarga solo el siguiente bloque para que el cambio sea instantáneo.
        [pdfIndex - step, pdfIndex + step].forEach(i => {
            if (i >= 0 && i < total) {
                const neighbor = new Image();
                neighbor.src = pdfCollection.pages[i];
            }
        });
    }

    function openPdfPreview(key, trigger) {
        const collection = pdfCollections[key];
        if (!pdfModal || !pdfImg || !collection) return;
        pdfTrigger = trigger || null;
        pdfCollection = collection;
        if (pdfTitle) pdfTitle.textContent = collection.title;
        if (pdfOpenLink) pdfOpenLink.href = collection.pdf;
        pdfModal.inert = false;
        pdfModal.classList.add('is-open');
        pdfModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        showPdfPage(0);
        if (pdfClose) {
            void pdfModal.offsetWidth;
            getComputedStyle(pdfModal).visibility;
            pdfClose.focus();
            window.requestAnimationFrame(() => {
                if (pdfModal.classList.contains('is-open')) pdfClose.focus();
            });
        }
    }

    function closePdfPreview() {
        if (!pdfModal || !pdfModal.classList.contains('is-open')) return;
        pdfModal.classList.remove('is-open', 'is-spread');
        pdfModal.setAttribute('aria-hidden', 'true');
        pdfModal.inert = true;
        document.body.style.overflow = '';
        if (pdfImg) pdfImg.removeAttribute('src');
        if (pdfImg2) {
            pdfImg2.hidden = true;
            pdfImg2.removeAttribute('src');
        }
        if (pdfPages) pdfPages.classList.remove('spread');
        if (pdfTrigger && typeof pdfTrigger.focus === 'function') pdfTrigger.focus();
        pdfTrigger = null;
        pdfCollection = null;
        pdfIndex = 0;
    }

    function stepPdf(delta) {
        if (!pdfModal || !pdfModal.classList.contains('is-open')) return;
        showPdfPage(pdfIndex + (useSpread() ? 2 * delta : delta));
    }

    function handleCompactChange() {
        if (pdfModal && pdfModal.classList.contains('is-open')) showPdfPage(pdfIndex);
    }

    if (compactQuery.addEventListener) {
        compactQuery.addEventListener('change', handleCompactChange);
    } else if (compactQuery.addListener) {
        compactQuery.addListener(handleCompactChange);
    }

    function trapPdfFocus(e) {
        if (!pdfModal || !pdfModal.classList.contains('is-open')) return;
        const focusable = Array.from(
            pdfModal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        ).filter(el => el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeLightbox();
            closePdfPreview();
            return;
        }
        if (!pdfModal || !pdfModal.classList.contains('is-open')) return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepPdf(1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepPdf(-1);
        } else if (e.key === 'Tab') {
            trapPdfFocus(e);
        }
    });

    document.querySelectorAll('.btn-view-pdf').forEach(btn => {
        btn.addEventListener('click', () => {
            openPdfPreview(btn.getAttribute('data-preview'), btn);
        });
    });

    if (pdfPrev) pdfPrev.addEventListener('click', () => stepPdf(-1));
    if (pdfNext) pdfNext.addEventListener('click', () => stepPdf(1));
    if (pdfClose) pdfClose.addEventListener('click', closePdfPreview);

    if (pdfModal) {
        pdfModal.addEventListener('click', (e) => {
            if (e.target === pdfModal) closePdfPreview();
        });
    }

    /* ==========================================================================
       Filtros del portafolio visual
       ========================================================================== */
    const designFilterBtns = document.querySelectorAll('.btn-design-filter');
    const designCards = document.querySelectorAll('#designs-gallery .design-card');

    designFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            designFilterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-filter');
            designCards.forEach(card => {
                const show = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
                if (show) {
                    card.classList.remove('design-filtered-out');
                    if (!prefersReducedMotion) {
                        card.style.animation = 'none';
                        void card.offsetWidth; // retrigger
                        card.style.animation = 'cardFadeIn 0.35s ease forwards';
                    }
                } else {
                    card.classList.add('design-filtered-out');
                }
            });
        });
    });

    /* ==========================================================================
       Filtros de trayectoria y habilidades
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.btn-filter');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const skillCards = document.querySelectorAll('.skill-category-card');
    let filterToken = 0;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const token = ++filterToken;

            filterButtons.forEach(button => {
                button.classList.remove('active');
                button.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-filter');
            const groups = [timelineItems, skillCards];

            groups.forEach(items => {
                items.forEach(item => {
                    const categories = (item.getAttribute('data-category') || '').split(' ');
                    const show = filterValue === 'all' || categories.includes(filterValue);

                    if (!prefersReducedMotion) {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.97)';
                    }

                    window.setTimeout(() => {
                        if (token !== filterToken) return;
                        item.classList.toggle('filtered-out', !show);
                        if (show) {
                            item.style.opacity = '';
                            item.style.transform = '';
                        }
                    }, prefersReducedMotion ? 0 : 180);
                });
            });
        });
    });

    /* ==========================================================================
       Animaciones de entrada al hacer scroll
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (prefersReducedMotion) {
        revealElements.forEach(el => el.classList.add('reveal-active'));
    } else if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(el => el.classList.add('reveal-active'));
    }

    /* ==========================================================================
       Formulario de contacto: abre el correo del visitante con el mensaje listo
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const btnSubmit = document.getElementById('btn-submit-message');
    const btnCopy = document.getElementById('btn-copy-message');
    const contactEmail = 'luisferdinang2@gmail.com';
    let lastMessage = '';

    function buildMailto(data) {
        const subject = `Consulta desde portafolio: ${data.subject}`;
        const body = [
            `Hola Luis,`,
            ``,
            data.message,
            ``,
            `---`,
            `Nombre: ${data.name}`,
            `Correo: ${data.email}`,
            `Enviado desde: ${window.location.href}`
        ].join('\n');

        return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function setStatus(message, type) {
        if (!formStatus) return;
        formStatus.className = `form-status${type ? ' ' + type : ''}`;
        formStatus.textContent = message;
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise((resolve, reject) => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                const ok = document.execCommand('copy');
                ok ? resolve() : reject(new Error('No se pudo copiar'));
            } catch (err) {
                reject(err);
            } finally {
                textarea.remove();
            }
        });
    }

    // Pequeño punto de prueba/depuración: window.__cvSite.buildMailto({...})
    window.__cvSite = { buildMailto };

    if (contactForm && formStatus && btnSubmit) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!contactForm.checkValidity()) {
                setStatus('Revisá los campos marcados antes de continuar.', 'error');
                return;
            }

            const data = new FormData(contactForm);
            const values = {
                name: String(data.get('name') || '').trim(),
                email: String(data.get('email') || '').trim(),
                subject: String(data.get('subject') || '').trim(),
                message: String(data.get('message') || '').trim()
            };

            lastMessage = `Para: ${contactEmail}\nAsunto: ${values.subject}\n\n${values.message}\n\n${values.name}\n${values.email}`;
            const href = buildMailto(values);

            btnSubmit.disabled = true;
            btnSubmit.querySelector('span').textContent = 'Abriendo correo…';
            setStatus('Preparando tu mensaje…', '');

            window.location.href = href;

            window.setTimeout(() => {
                btnSubmit.disabled = false;
                const span = btnSubmit.querySelector('span');
                if (span) span.textContent = 'Enviar Mensaje';
                setStatus('Tu app de correo debería abrirse con el mensaje listo. Si no fue así, copiá el mensaje y enviámelo por email.', 'success');
                if (btnCopy) btnCopy.hidden = false;
            }, 900);
        });

        if (btnCopy) {
            btnCopy.addEventListener('click', async () => {
                if (!lastMessage) return;
                try {
                    await copyText(lastMessage);
                    setStatus('Mensaje copiado. Pegalo en un correo hacia ' + contactEmail + '.', 'success');
                } catch (err) {
                    setStatus('No se pudo copiar automáticamente. Seleccioná el texto del formulario y copialo manualmente.', 'error');
                }
            });
        }
    }
});
