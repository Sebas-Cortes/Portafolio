import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  const mm = gsap.matchMedia();

  // Configuración cuando NO hay preferencia de movimiento reducido
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // ----------------------------------------------------
    // 1. HERO ENTRANCE (Animación de carga inicial)
    // ----------------------------------------------------
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });

    heroTl
      // La tarjeta de Perfil técnico inicia inmediatamente al cargar la página (posición 0)
      .from(
        '#hero-summary-card',
        {
          x: 35,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power3.out',
        },
        0
      )
      .from(
        '.stack-item',
        {
          y: 15,
          autoAlpha: 0,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power3.out',
        },
        0.15
      )
      // Texto e interacciones del lado izquierdo en paralelo
      .from(
        '.hero .eyebrow',
        {
          y: 20,
          autoAlpha: 0,
        },
        0
      )
      .from(
        '#hero-title',
        {
          y: 35,
          autoAlpha: 0,
        },
        0.12
      )
      .from(
        '#hero-copy',
        {
          y: 25,
          autoAlpha: 0,
        },
        0.25
      )
      .from(
        '#hero-actions .button',
        {
          y: 20,
          autoAlpha: 0,
          stagger: 0.1,
          clearProps: 'transform',
        },
        0.38
      );

    // ----------------------------------------------------
    // 2. SOBRE MÍ (ScrollTrigger)
    // ----------------------------------------------------
    const aboutTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#sobre-mi',
        start: 'top 82%',
        toggleActions: 'play none none none',
        once: true,
      },
    });

    aboutTl
      .from('#about-copy', {
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
      .from(
        '.principle',
        {
          y: 30,
          autoAlpha: 0,
          stagger: 0.14,
          duration: 0.7,
          ease: 'power2.out',
        },
        '-=0.5'
      );

    // ----------------------------------------------------
    // 3. PROYECTOS DESTACADOS (ScrollTrigger)
    // ----------------------------------------------------
    gsap.from('#proyectos .section-header', {
      scrollTrigger: {
        trigger: '#proyectos',
        start: 'top 82%',
        toggleActions: 'play none none none',
        once: true,
      },
      y: 35,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power2.out',
    });

    gsap.from('.project-card', {
      scrollTrigger: {
        trigger: '.projects-grid',
        start: 'top 85%',
        toggleActions: 'play none none none',
        once: true,
      },
      y: 45,
      autoAlpha: 0,
      stagger: 0.18,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    // Hover interactive elevation para tarjetas de proyecto
    const projectCards = document.querySelectorAll<HTMLElement>('.project-card');
    projectCards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -6, scale: 1.01, duration: 0.25, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, scale: 1, duration: 0.25, ease: 'power2.out' });
      });
    });

    // ----------------------------------------------------
    // 4. HABILIDADES (ScrollTrigger)
    // ----------------------------------------------------
    const skillsTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#habilidades',
        start: 'top 82%',
        toggleActions: 'play none none none',
        once: true,
      },
    });

    skillsTl
      .from('#skills-note', {
        x: -35,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power2.out',
      })
      .from(
        '.badge-group',
        {
          y: 35,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 0.75,
          ease: 'power2.out',
        },
        '-=0.6'
      )
      .from(
        '.skill-badge',
        {
          scale: 0.8,
          autoAlpha: 0,
          stagger: 0.03,
          duration: 0.45,
          ease: 'back.out(1.6)',
        },
        '-=0.4'
      );

    // Hover micro-interacción en badges de habilidades
    const skillBadges = document.querySelectorAll<HTMLElement>('.skill-badge');
    skillBadges.forEach((badge) => {
      badge.addEventListener('mouseenter', () => {
        gsap.to(badge, { scale: 1.07, y: -2, duration: 0.2, ease: 'power2.out' });
      });
      badge.addEventListener('mouseleave', () => {
        gsap.to(badge, { scale: 1, y: 0, duration: 0.2, ease: 'power2.out' });
      });
    });

    // ----------------------------------------------------
    // 5. CONTACTO (ScrollTrigger)
    // ----------------------------------------------------
    const contactTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#contacto',
        start: 'top 82%',
        toggleActions: 'play none none none',
        once: true,
      },
    });

    contactTl
      .from('#contact-card', {
        x: -40,
        autoAlpha: 0,
        duration: 0.85,
        ease: 'power2.out',
      })
      .from(
        '#contact-form',
        {
          x: 40,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'power2.out',
        },
        '-=0.85'
      )
      .from(
        '.direct-link',
        {
          y: 15,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.5,
        },
        '-=0.4'
      );

    // ----------------------------------------------------
    // 6. HEADER ELEVACIÓN AL SCROLLEAR
    // ----------------------------------------------------
    const header = document.querySelector<HTMLElement>('.site-header');
    if (header) {
      ScrollTrigger.create({
        start: 'top -30',
        onUpdate: (self) => {
          if (self.direction === 1 && self.scroll() > 50) {
            header.classList.add('header-scrolled');
          } else if (self.scroll() <= 20) {
            header.classList.remove('header-scrolled');
          }
        },
      });
    }

    // Hover micro-interactions en botones
    const buttons = document.querySelectorAll<HTMLElement>('.button');
    buttons.forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.03, duration: 0.2, ease: 'power1.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, duration: 0.2, ease: 'power1.out' });
      });
    });
  });

  // Configuración accesible cuando SÍ hay preferencia de movimiento reducido
  mm.add('(prefers-reduced-motion: reduce)', () => {
    // Asegurar visibilidad completa inmediata de todos los elementos sin movimiento
    gsap.set(
      [
        '.hero .eyebrow',
        '#hero-title',
        '#hero-copy',
        '#hero-actions .button',
        '#hero-summary-card',
        '.stack-item',
        '#about-copy',
        '.principle',
        '#proyectos .section-header',
        '.project-card',
        '#skills-note',
        '.badge-group',
        '.skill-badge',
        '#contact-card',
        '#contact-form',
        '.direct-link',
      ],
      { autoAlpha: 1, y: 0, x: 0, scale: 1 }
    );
  });
}
