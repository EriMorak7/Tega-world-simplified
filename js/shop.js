/* 
  TEGA'S WORLD - Shop Grid & Filter Page Logic
  Handles: Dynamic product loading, URL-based category filtering, sorting, and mobile overlays.
*/

document.addEventListener('DOMContentLoaded', () => {
  initShop();
});

function initShop() {
  // Selectors
  const productGrid = document.getElementById('product-grid');
  const categoryFilters = document.querySelectorAll('#category-filter-list .filter-item');
  const desktopSort = document.getElementById('desktop-sort-select');
  const sidebarSort = document.getElementById('sidebar-sort-select');
  const shopHeading = document.getElementById('shop-heading');
  
  const desktopCountBadge = document.getElementById('desktop-results-count');
  const mobileCountBadge = document.getElementById('mobile-results-count');
  
  // Mobile drawer selectors
  const mobileFilterBtn = document.getElementById('mobile-filter-btn');
  const shopSidebar = document.getElementById('shop-sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');

  // Load URL query parameters
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get('category') || 'all';
  let activeSort = params.get('sort') || 'newest';
  let searchQuery = params.get('search') || '';

  // Toggle apply button display based on mobile state
  if (window.innerWidth < 768 && closeSidebarBtn) {
    closeSidebarBtn.style.display = 'block';
  }

  // Update Category Badge Counts on load
  updateCategoryCounts();

  // Highlight active filter based on URL parameter
  updateActiveFilterClass(activeCategory);

  // Sync sorting selectors with URL parameter
  if (desktopSort) desktopSort.value = activeSort;
  if (sidebarSort) sidebarSort.value = activeSort;

  // Initial Product Render
  renderProducts();

  // Category filter click handler
  categoryFilters.forEach(item => {
    item.addEventListener('click', () => {
      activeCategory = item.getAttribute('data-category');
      
      // Update URL search parameters without page reload
      updateURLParams('category', activeCategory);
      
      // Update heading text and classes
      updateActiveFilterClass(activeCategory);
      
      // Render
      renderProducts();

      // Close mobile drawer on item select
      if (window.innerWidth < 768) {
        closeMobileSidebar();
      }
    });
  });

  // Desktop Sort change handler
  if (desktopSort) {
    desktopSort.addEventListener('change', (e) => {
      activeSort = e.target.value;
      if (sidebarSort) sidebarSort.value = activeSort;
      updateURLParams('sort', activeSort);
      renderProducts();
    });
  }

  // Mobile Sort change handler (inside sidebar)
  if (sidebarSort) {
    sidebarSort.addEventListener('change', (e) => {
      activeSort = e.target.value;
      if (desktopSort) desktopSort.value = activeSort;
      updateURLParams('sort', activeSort);
      renderProducts();
    });
  }

  // Mobile Filter Drawer Handlers
  if (mobileFilterBtn && shopSidebar && sidebarBackdrop) {
    mobileFilterBtn.addEventListener('click', () => {
      shopSidebar.classList.add('is-open');
      sidebarBackdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden'; // Lock background scrolling
    });

    sidebarBackdrop.addEventListener('click', closeMobileSidebar);
    if (closeSidebarBtn) {
      closeSidebarBtn.addEventListener('click', closeMobileSidebar);
    }
  }

  function closeMobileSidebar() {
    shopSidebar.classList.remove('is-open');
    sidebarBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  // Render product listing
  function renderProducts() {
    if (!productGrid) return;
    
    // Get products for selected category
    let filtered = getProductsByCategory(activeCategory);

    // Apply search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.tags && p.tags.some(tag => tag.toLowerCase().includes(q)))
      );
    }

    // Apply sorting
    if (activeSort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      // Default: newest first (new products take priority, then original array sequence)
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    // Set count display text
    const countText = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;
    if (desktopCountBadge) desktopCountBadge.textContent = countText;
    if (mobileCountBadge) mobileCountBadge.textContent = countText;

    // Generate product HTML string
    if (filtered.length === 0) {
      productGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 0;">
          <p>No products found in this collection.</p>
        </div>
      `;
      return;
    }

    productGrid.innerHTML = filtered.map(prod => productCardHTML(prod)).join('');
  }

  // Generate product card HTML template
  function productCardHTML(product) {
    const isSale = product.compareAtPrice && product.compareAtPrice > product.price;
    const saleBadge = isSale ? `<span class="badge--sale">Sale</span>` : '';
    const newBadge = product.isNew ? `<span class="badge--new">New</span>` : '';
    const imageToUse = product.images && product.images[0] ? product.images[0] : 'https://placehold.co/600x800?text=Premium+Fashion';

    return `
      <a href="product.html?id=${product.id}" class="product-card">
        <div class="product-card__image-wrap">
          <img src="${imageToUse}" alt="${product.name}" loading="lazy">
          ${saleBadge}
          ${newBadge}
        </div>
        <div class="product-card__info">
          <h3 class="product-card__name">${product.name}</h3>
          <div class="product-card__price">
            <span class="price">${formatPrice(product.price)}</span>
            ${isSale ? `<span class="price--compare">${formatPrice(product.compareAtPrice)}</span>` : ''}
          </div>
        </div>
      </a>
    `;
  }

  // Helper: counts items under categories
  function updateCategoryCounts() {
    document.getElementById('count-all').textContent = PRODUCTS.length;
    document.getElementById('count-dresses').textContent = PRODUCTS.filter(p => p.category === 'dresses').length;
    document.getElementById('count-sets').textContent = PRODUCTS.filter(p => p.category === 'sets').length;
    document.getElementById('count-outerwear').textContent = PRODUCTS.filter(p => p.category === 'outerwear').length;
    document.getElementById('count-accessories').textContent = PRODUCTS.filter(p => p.category === 'accessories').length;
  }

  // Helper: updates filter link styling and page headings
  function updateActiveFilterClass(categoryVal) {
    categoryFilters.forEach(filter => {
      if (filter.getAttribute('data-category') === categoryVal) {
        filter.classList.add('is-active');
      } else {
        filter.classList.remove('is-active');
      }
    });

    if (shopHeading) {
      if (searchQuery) {
        shopHeading.textContent = `Search Results for "${searchQuery}"`;
      } else if (categoryVal === 'all') {
        shopHeading.textContent = 'All Collections';
      } else if (categoryVal === 'dresses') {
        shopHeading.textContent = 'Dresses';
      } else if (categoryVal === 'sets') {
        shopHeading.textContent = 'Co-ord Sets';
      } else if (categoryVal === 'outerwear') {
        shopHeading.textContent = 'Outerwear';
      } else if (categoryVal === 'accessories') {
        shopHeading.textContent = 'Artisanal Accessories';
      }
    }
  }

  // Helper: updates URL parameter values
  function updateURLParams(key, value) {
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set(key, value);
    window.history.pushState({ path: currentUrl.href }, '', currentUrl.href);
  }
}
