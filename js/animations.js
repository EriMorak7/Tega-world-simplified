/* 
  TEGA'S WORLD - Scroll Reveal Animations
  Uses the native Intersection Observer API to detect elements in view 
  and toggle the 'is-visible' CSS class for smooth, high-end reveals.
*/

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
});

function initScrollReveal() {
  // Check if IntersectionObserver is supported (fallback to immediate display if not)
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('[data-reveal]').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px 0px -80px 0px', // slightly offset trigger line for premium timing
    threshold: 0.12 // percentage of item visible before triggering
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Trigger reveal
        entry.target.classList.add('is-visible');
        
        // Stop tracking this element once revealed to optimize performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Bind Observer to revealable elements
  const revealElements = document.querySelectorAll('[data-reveal]');
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}
