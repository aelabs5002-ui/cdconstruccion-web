/* js/main.js */
window.history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

// Eliminar cualquier hash de la URL al cargar para evitar salto automático
if (window.location.hash) {
    window.history.replaceState('', document.title, window.location.pathname + window.location.search);
}

document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);
    setTimeout(() => window.scrollTo(0, 0), 10);

    // 0. Lazy Loading Backgrounds
    const lazyBackgrounds = document.querySelectorAll('.lazy-bg');
    if ('IntersectionObserver' in window) {
        let lazyBackgroundObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let lazyBackground = entry.target;
                    lazyBackground.style.backgroundImage = `url('${lazyBackground.dataset.bg}')`;
                    lazyBackground.classList.add('loaded');
                    lazyBackgroundObserver.unobserve(lazyBackground);
                }
            });
        }, { rootMargin: "200px 0px" });

        lazyBackgrounds.forEach(function(lazyBackground) {
            lazyBackgroundObserver.observe(lazyBackground);
        });
    } else {
        // Fallback for older browsers
        lazyBackgrounds.forEach(function(bg) {
            bg.style.backgroundImage = `url('${bg.dataset.bg}')`;
            bg.classList.add('loaded');
        });
    }

    // 1. Header Scroll Effect & Active State
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a:not(.btn-primary)');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (!window.isClickScrolling) {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollY >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => link.classList.remove('active'));
            if (current) {
                const activeLinks = document.querySelectorAll(`.nav-links a[href="#${current}"]:not(.btn-primary)`);
                activeLinks.forEach(link => link.classList.add('active'));
            }
        }
    });

    // 2. Parallax Effect Hero and Cinematic
    const heroBg = document.getElementById('hero-bg');
    const cinematicBgs = document.querySelectorAll('.cinematic-bg');
    
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        if(scroll < window.innerHeight && heroBg) {
            heroBg.style.transform = `translateY(${scroll * 0.3}px) scale(1.05)`;
        }
        
        cinematicBgs.forEach(bg => {
            if (bg) {
                const rect = bg.parentElement.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    const offset = (window.innerHeight - rect.top) * 0.15;
                    bg.style.transform = `translateY(${offset}px)`;
                }
            }
        });
    });

    // 3. Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // 4. Smooth Scroll
    window.isClickScrolling = false;

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            // Close menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                mobileMenuBtn.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }

            if (this.closest('.nav-links') && !this.classList.contains('btn-primary')) {
                document.querySelectorAll('.nav-links a:not(.btn-primary)').forEach(link => link.classList.remove('active'));
                this.classList.add('active');
                
                window.isClickScrolling = true;
                setTimeout(() => { window.isClickScrolling = false; }, 800);
            }

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
