/* 
  TEGA'S WORLD - Navigation and Global Scripts
  Loads header and footer templates, updates cart count, manages mobile navigation menu
*/

document.addEventListener('DOMContentLoaded', () => {
  initGlobalComponents();
});

async function initGlobalComponents() {
  // Load Header and Footer templates from the components folder
  await loadComponent('nav-placeholder', 'components/header.html');
  await loadComponent('footer-placeholder', 'components/footer.html');
  
  // Initialize Mobile Hamburger Menu
  initMobileMenu();
  
  // Set up live cart count update listener
  updateCartBadge();
  window.addEventListener('storage', (e) => {
    if (e.key === 'tega_cart') {
      updateCartBadge();
    }
  });

  // Initialize Search Overlay
  initSearchOverlay();

  // Newsletter Submit Handler
  const newsForms = document.querySelectorAll('.newsletter-form');
  newsForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing to Tega's World with: ${email}!`);
      form.reset();
    });
  });
}

const HEADER_HTML = `<header>
  <div class="container header-container">
    <!-- Hamburger Menu Toggle for Mobile -->
    <button class="icon-btn menu-toggle-btn" id="menu-toggle-btn" aria-label="Toggle Navigation Menu">
      <svg viewBox="0 0 24 24" width="24" height="24">
        <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" stroke-width="1.5"/>
        <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" stroke-width="1.5"/>
        <line x1="4" y1="18" x2="20" y2="18" stroke="currentColor" stroke-width="1.5"/>
      </svg>
    </button>

    <!-- Brand Logo -->
    <a href="index.html" class="logo">
      Tega<span>.</span>
    </a>

    <!-- Desktop Navigation Links -->
    <nav class="nav-links" id="nav-menu">
      <a href="shop.html" class="nav-link">Shop</a>
      <a href="lookbook.html" class="nav-link">Lookbook</a>
      <a href="blog.html" class="nav-link">Journal</a>
      <a href="about.html" class="nav-link">About</a>
      <a href="contact.html" class="nav-link">Contact</a>
    </nav>

    <!-- Header Actions (Search, Wishlist, Cart) -->
    <div class="nav-actions">
      <!-- Search -->
      <button class="icon-btn" id="search-toggle-btn" aria-label="Search">
        <svg viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
      </button>

      <!-- Wishlist -->
      <a href="wishlist.html" class="icon-btn" aria-label="Wishlist">
        <svg viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </a>

      <!-- Customer Account Profile -->
      <a href="account.html" class="icon-btn" aria-label="Account">
        <svg viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      </a>

      <!-- Shopping Cart -->
      <a href="cart.html" class="icon-btn" aria-label="Shopping Cart">
        <svg viewBox="0 0 24 24">
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.9 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
        </svg>
        <span class="badge cart-count" id="cart-count">0</span>
      </a>
    </div>
  </div>
</header>

<!-- Search Overlay -->
<div class="search-overlay" id="search-overlay">
  <div class="search-container">
    <button class="icon-btn search-close" id="search-close-btn" aria-label="Close Search">
      <svg viewBox="0 0 24 24" width="24" height="24">
        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
      </svg>
    </button>
    <form class="search-form" id="search-form" action="shop.html" method="get">
      <input type="text" name="search" placeholder="Search for dresses, accessories..." required autocomplete="off">
      <button type="submit" class="btn btn--primary">Search</button>
    </form>
  </div>
</div>`;

const FOOTER_HTML = `<footer>
  <div class="container">
    <div class="footer-grid">
      <!-- Brand Profile -->
      <div class="footer-col">
        <h4 style="font-family: var(--font-heading); font-size: 1.25rem; letter-spacing: 0.1em; color: var(--color-text-light);">TEGA.</h4>
        <p>Premium modern African design crafted with pure, sustainably sourced materials. Redefining high-fashion narratives from Nigeria to the world.</p>
        <div class="footer-socials">
          <a href="#" class="social-link" aria-label="Instagram">
            <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
          </a>
          <a href="#" class="social-link" aria-label="Twitter">
            <svg viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
          </a>
          <a href="#" class="social-link" aria-label="Pinterest">
            <svg viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.966 1.406-5.966s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.204 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.621 0 11.988-5.367 11.988-11.987C24.005 5.368 18.638 0 12.017 0z"/></svg>
          </a>
        </div>
      </div>

      <!-- Shop Menu -->
      <div class="footer-col">
        <h4>Shop</h4>
        <ul class="footer-links">
          <li><a href="shop.html?category=all">All Collections</a></li>
          <li><a href="shop.html?category=dresses">Dresses</a></li>
          <li><a href="shop.html?category=sets">Co-ord Sets</a></li>
          <li><a href="shop.html?category=outerwear">Outerwear</a></li>
          <li><a href="shop.html?category=accessories">Accessories</a></li>
        </ul>
      </div>

      <!-- Support Links -->
      <div class="footer-col">
        <h4>Customer Care</h4>
        <ul class="footer-links">
          <li><a href="faq.html">FAQ</a></li>
          <li><a href="size-guide.html">Size Guide</a></li>
          <li><a href="shipping-returns.html">Shipping & Returns</a></li>
          <li><a href="reviews.html">Customer Reviews</a></li>
          <li><a href="contact.html">Track Order</a></li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div class="footer-col">
        <h4>Stay in the Loop</h4>
        <p>Subscribe to receive early access to new collection drops, campaigns, and exclusive updates.</p>
        <form class="newsletter-form" id="newsletter-form">
          <input type="email" placeholder="Your Email Address" required>
          <button type="submit">Join</button>
        </form>
      </div>
    </div>

    <!-- Copyright Details -->
    <div class="footer-bottom">
      <p>&copy; 2026 Tega's World. All rights reserved.</p>
      <p>Designed in Lagos, Nigeria.</p>
    </div>
  </div>
</footer>`;

async function loadComponent(placeholderId, filePath) {
  const container = document.getElementById(placeholderId);
  if (!container) return;
  if (placeholderId === 'nav-placeholder') {
    container.innerHTML = HEADER_HTML;
  } else if (placeholderId === 'footer-placeholder') {
    container.innerHTML = FOOTER_HTML;
  }
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('is-open');
      toggleBtn.classList.toggle('is-active');
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (event) => {
      const clickInside = navMenu.contains(event.target) || toggleBtn.contains(event.target);
      if (!clickInside && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        toggleBtn.classList.remove('is-active');
      }
    });

    // Close menu when resizing to desktop widths
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        toggleBtn.classList.remove('is-active');
      }
    });
  }
}

function initSearchOverlay() {
  const searchBtn = document.getElementById('search-toggle-btn');
  const closeBtn = document.getElementById('search-close-btn');
  const overlay = document.getElementById('search-overlay');
  const input = overlay ? overlay.querySelector('input') : null;

  if (searchBtn && overlay && closeBtn) {
    searchBtn.addEventListener('click', () => {
      overlay.classList.add('is-open');
      if (input) setTimeout(() => input.focus(), 100);
    });

    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('is-open');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        overlay.classList.remove('is-open');
      }
    });
  }
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;

  try {
    const cart = JSON.parse(localStorage.getItem('tega_cart')) || [];
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    badge.textContent = totalCount;
    // Show/hide count if 0
    badge.style.display = totalCount > 0 ? 'flex' : 'none';
  } catch (e) {
    console.error('Error updating cart count badge', e);
    badge.style.display = 'none';
  }
}

// Global function to trigger badge updates from other pages
window.updateCartBadgeGlobal = updateCartBadge;
