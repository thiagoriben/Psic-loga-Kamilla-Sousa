/**
 * Kamilla Sousa Psicóloga — Landing Page Scripts
 * Handles: Hero animations, scroll reveals, counters,
 * parallax, sticky bar, FAQ accordion, reduced motion
 */

(function () {
    'use strict';

    /* ============================================================
       REDUCED MOTION CHECK
       ============================================================ */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ============================================================
       HERO STAGGERED REVEAL
       ============================================================ */
    function initHeroAnimations() {
        if (prefersReducedMotion) return;

        const heroElements = document.querySelectorAll('.animate-hero');
        heroElements.forEach((el) => {
            const delay = parseInt(el.dataset.delay || '0', 10);
            setTimeout(() => {
                el.classList.add('animated');
            }, delay + 100);
        });
    }

    /* ============================================================
       SCROLL-TRIGGERED REVEAL (IntersectionObserver)
       ============================================================ */
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal');

        if (prefersReducedMotion) {
            revealElements.forEach((el) => el.classList.add('visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    /* ============================================================
       ANIMATED COUNTERS
       ============================================================ */
    function animateCounter(el, target, isDecimal, duration) {
        if (prefersReducedMotion) {
            el.textContent = isDecimal ? target.toFixed(1) : target;
            return;
        }

        const startTime = performance.now();
        const startValue = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = startValue + (target - startValue) * eased;

            el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = isDecimal ? target.toFixed(1) : target;
            }
        }

        requestAnimationFrame(update);
    }

    function initCounters() {
        const counterEls = document.querySelectorAll('.counter__number');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const target = parseFloat(el.dataset.target);
                        const isDecimal = el.classList.contains('counter__number--decimal');
                        animateCounter(el, target, isDecimal, 1800);
                        observer.unobserve(el);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counterEls.forEach((el) => observer.observe(el));
    }

    /* ============================================================
       PARALLAX HERO (light, 0.5x scroll)
       ============================================================ */
    function initParallax() {
        if (prefersReducedMotion) return;

        const heroBlock = document.querySelector('.hero__image-block');
        if (!heroBlock) return;

        let ticking = false;

        function updateParallax() {
            const scrollY = window.scrollY;
            const heroHeight = document.querySelector('.hero').offsetHeight;

            if (scrollY <= heroHeight) {
                heroBlock.style.transform = `translateY(${scrollY * 0.12}px)`;
            }
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }

    /* ============================================================
       STICKY BAR (show after hero)
       ============================================================ */
    function initStickyBar() {
        const stickyBar = document.getElementById('stickyBar');
        const hero = document.getElementById('hero');
        if (!stickyBar || !hero) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        stickyBar.classList.add('visible');
                    } else {
                        stickyBar.classList.remove('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        observer.observe(hero);
    }

    /* ============================================================
       FAQ ACCORDION
       ============================================================ */
    function initFAQ() {
        const faqItems = document.querySelectorAll('.faq__item');

        faqItems.forEach((item) => {
            const btn = item.querySelector('.faq__question');
            const answer = item.querySelector('.faq__answer');

            if (!btn || !answer) return;

            btn.addEventListener('click', () => {
                const isExpanded = btn.getAttribute('aria-expanded') === 'true';

                // Close all others
                faqItems.forEach((otherItem) => {
                    const otherBtn = otherItem.querySelector('.faq__question');
                    const otherAnswer = otherItem.querySelector('.faq__answer');
                    if (otherBtn && otherAnswer && otherBtn !== btn) {
                        otherBtn.setAttribute('aria-expanded', 'false');
                        otherAnswer.hidden = true;
                    }
                });

                // Toggle current
                btn.setAttribute('aria-expanded', String(!isExpanded));
                answer.hidden = isExpanded;
            });
        });
    }

    /* ============================================================
       SMOOTH SCROLL FOR ANCHOR LINKS
       ============================================================ */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetId = anchor.getAttribute('href').slice(1);
                const target = document.getElementById(targetId);
                if (target) {
                    e.preventDefault();
                    const offset = 80; // account for sticky bar
                    const top = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            });
        });
    }

    /* ============================================================
       STAGGER REVEAL DELAYS
       ============================================================ */
    function initStaggerDelays() {
        // Pain items
        document.querySelectorAll('.pain__item').forEach((el, i) => {
            el.style.transitionDelay = `${i * 80}ms`;
        });

        // Value cards
        document.querySelectorAll('.value-card').forEach((el, i) => {
            el.style.transitionDelay = `${i * 100}ms`;
        });

        // Testimonials
        document.querySelectorAll('.testimonial').forEach((el, i) => {
            el.style.transitionDelay = `${i * 120}ms`;
        });

        // How steps
        document.querySelectorAll('.how__step').forEach((el, i) => {
            el.style.transitionDelay = `${i * 150}ms`;
        });
    }

    /* ============================================================
       INIT ALL
       ============================================================ */
    function init() {
        initHeroAnimations();
        initScrollReveal();
        initCounters();
        initParallax();
        initStickyBar();
        initFAQ();
        initSmoothScroll();
        initStaggerDelays();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
