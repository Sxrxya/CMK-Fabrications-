// main.js - Core Logic for CMK Fabrication

// 1. Lenis Smooth Scroll Setup
const lenis = new window.Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// 2. Custom Cursor Implementation
const cursor = document.getElementById('custom-cursor');
const cursorDot = document.querySelector('.cursor-dot');
const cursorSvg = document.querySelector('.cursor-svg');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

if (cursor && window.matchMedia("(pointer: fine)").matches) {
  // Update mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow
  const loop = () => {
    const ease = 0.2;
    cursorX += (mouseX - cursorX) * ease;
    cursorY += (mouseY - cursorY) * ease;
    
    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Hover states on interactive elements
  const hoverElements = document.querySelectorAll('a, button, input, textarea, .cursor-hover');
  
  hoverElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hovering');
      
      // Check if it's a gallery image (add magnifying glass class to cursor if needed)
      if(el.classList.contains('gallery-img-wrap')) {
        cursor.classList.add('cursor-magnify');
      } else {
        cursorSvg.classList.add('grinder');
      }
    });
    
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hovering');
      cursor.classList.remove('cursor-magnify');
      cursorSvg.classList.remove('grinder');
    });
  });
  
  // Spark Trail Effect
  document.addEventListener('mousemove', createSparkTrail);
}

// Spark Trail function
function createSparkTrail(e) {
  if(Math.random() > 0.8) { // Only create sparks occasionally
    const spark = document.createElement('div');
    spark.className = 'loader-spark'; // Reuse spark style
    spark.style.position = 'fixed';
    spark.style.left = e.clientX + 'px';
    spark.style.top = e.clientY + 'px';
    spark.style.pointerEvents = 'none';
    spark.style.zIndex = '9998';
    document.body.appendChild(spark);
    
    // Animate and remove
    setTimeout(() => {
      spark.style.transition = 'all 0.5s ease-out';
      spark.style.transform = `translate(${(Math.random() - 0.5) * 50}px, ${(Math.random() - 0.5) * 50}px) scale(0)`;
      spark.style.opacity = '0';
      setTimeout(() => spark.remove(), 500);
    }, 50);
  }
}

// 3. Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
if(navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// 4. Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = menuToggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
}

// Expose lenis to global for ScrollTrigger coordination
window.lenis = lenis;
