// ==========================================================
// script.js
// A few small, beginner-friendly interactive touches.
// Every function has a comment explaining what it does and why.
// ==========================================================

// ---- 1. Mobile menu toggle ----
// Grabs the hamburger button and the nav links, and toggles
// a CSS class that shows/hides the menu on small screens.
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close the mobile menu automatically when a link is clicked,
// so the menu doesn't stay open after navigating to a section.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ---- 2. Typing effect in the hero ----
// Cycles through a few phrases, typing and deleting each one,
// to make the hero feel alive without needing a video or image.
const phrases = [
  'one commit at a time.',
  'one bug fixed at a time.',
  'one project at a time.',
];

const typedEl = document.getElementById('typedText');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedEl.textContent = currentPhrase.slice(0, charIndex);

  let delay = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 1400; // pause at the end of a phrase before deleting
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}

// Respect users who've asked their system to reduce motion.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (typedEl) {
  if (prefersReducedMotion) {
    typedEl.textContent = phrases[0];
  } else {
    typeLoop();
  }
}

// ---- 3. Auto-update the footer year ----
// So the "last updated" year never goes stale.
document.getElementById('year').textContent = new Date().getFullYear();
