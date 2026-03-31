// animations.js - GSAP integration for CMK Fabrication

// 1. Initial Page Load Transition (Entrance)
window.addEventListener('load', () => {
  // Register GSAP Plugins
  gsap.registerPlugin(ScrollTrigger);
  
  // Smooth scroll sync with scrollTrigger
  const lenis = window.lenis;
  if(lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0, 0);
  }

  // Entrance Animation
  const overlay = document.querySelector('.transition-overlay');
  
  if(overlay) {
    // 1. Bar loads
    gsap.to('.loader-bar', { width: '100%', duration: 0.8, ease: 'power2.inOut' });
    gsap.to('.transition-branding', { opacity: 1, duration: 0.5, delay: 0.3 });
    
    // 2. Overlay wipes away diagonally
    gsap.to(overlay, {
      clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)', // Diagonal clear
      duration: 0.8,
      delay: 1,
      ease: 'power3.inOut',
      onComplete: () => {
        overlay.style.display = 'none';
        initScrollAnimations(); // Start other animations
      }
    });
  } else {
    initScrollAnimations();
  }

  // 3. Setup Link Interception for Exit Transitions
  setupPageTransitions();
});

function initScrollAnimations() {
  // Hero Animation
  const heroTl = gsap.timeline();
  if (document.querySelector('.hero-title')) {
    heroTl.to('.hero-title', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
          .to('.hero-subtitle', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.6')
          .to('.hero-actions', { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  }

  // Stagger Content on Scroll
  const elementsToAnimate = document.querySelectorAll('.fade-up, .card-bento, .stat-item, .about-highlight');
  
  elementsToAnimate.forEach((el) => {
    gsap.fromTo(el, 
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none' // Play once
        }
      }
    );
  });
}

function setupPageTransitions() {
  const links = document.querySelectorAll('a');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      // Ignore anchors, external links, or new tabs
      if (
        link.hostname !== window.location.hostname || 
        link.pathname === window.location.pathname ||
        link.hasAttribute('target') ||
        link.getAttribute('href').startsWith('#')
      ) return;

      e.preventDefault();
      const targetUrl = link.href;

      // Create Shimmer Exit Overlay dynamically
      const exitOverlay = document.createElement('div');
      exitOverlay.className = 'exit-overlay';
      exitOverlay.style.position = 'fixed';
      exitOverlay.style.top = '0';
      exitOverlay.style.left = '0';
      exitOverlay.style.width = '100%';
      exitOverlay.style.height = '100vh';
      exitOverlay.style.backgroundColor = '#0a0a0a';
      exitOverlay.style.zIndex = '99999';
      exitOverlay.style.opacity = '0';
      exitOverlay.style.pointerEvents = 'all';
      
      // Add metallic shimmer effect using pseudo element via style tag
      const style = document.createElement('style');
      style.innerHTML = `
        .exit-overlay::before {
          content: '';
          position: absolute;
          top: 0; left: -100%; width: 50%; height: 100%;
          background: linear-gradient(to right, transparent, rgba(255,107,0,0.2), transparent);
          transform: skewX(-20deg);
          animation: shimmer 1s infinite;
        }
        @keyframes shimmer { 100% { left: 200%; } }
      `;
      document.head.appendChild(style);
      document.body.appendChild(exitOverlay);

      gsap.to(exitOverlay, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          window.location.href = targetUrl;
        }
      });
    });
  });
}
