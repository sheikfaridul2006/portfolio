/**
 * ============================================================================
 * SHEIK FARIDUL M — 3D TILT & PARALLAX ENGINE
 * Adds subtle, high-performance 3D perspective tilt & radial mouse sheen
 * to cards, widgets, and interactive surfaces.
 * Respects prefers-reduced-motion.
 * ============================================================================
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // 1. Perspective Tilt for Project Editorial Cards & Visual Showcase
  const tiltCards = document.querySelectorAll(
    '.project-editorial-card, .skill-category-card, .cert-credential-card, .about-profile-card, .achievement-winner-card'
  );

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Restrained, subtle angles for a premium feel
      const rotateX = ((y - centerY) / centerY) * -4; // Max -4 to +4 deg
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

      // Set dynamic CSS variables for radial mouse flashlight effect
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });

  // 2. Subtle Micro-tilt for Hero Text or Badges
  const heroTextCol = document.querySelector('.hero-text-col');
  if (heroTextCol) {
    heroTextCol.addEventListener('mousemove', (e) => {
      const rect = heroTextCol.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const moveX = ((x - centerX) / centerX) * 6;
      const moveY = ((y - centerY) / centerY) * 6;

      const tagBadge = heroTextCol.querySelector('.section-tag-badge');
      if (tagBadge) {
        tagBadge.style.transform = `translate3d(${moveX * 0.5}px, ${moveY * 0.5}px, 0)`;
      }
    });

    heroTextCol.addEventListener('mouseleave', () => {
      const tagBadge = heroTextCol.querySelector('.section-tag-badge');
      if (tagBadge) tagBadge.style.transform = '';
    });
  }
})();
