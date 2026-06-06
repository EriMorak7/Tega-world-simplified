/* 
  TEGA'S WORLD - Wishlist Module API & Page Logic
  Handles: Wishlist storage helpers and loading saved items into the wishlist page grid.
*/

const WISHLIST_STORAGE_KEY = 'tega_wishlist';

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY)) || [];
  } catch (e) {
    console.error('Failed to parse wishlist storage', e);
    return [];
  }
}

function saveWishlist(wishlist) {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  } catch (e) {
    console.error('Failed to save wishlist storage', e);
  }
}

function toggleWishlist(productId) {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  let added = false;

  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(productId);
    added = true;
  }
  saveWishlist(wishlist);
  return added;
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

// Page render script
document.addEventListener('DOMContentLoaded', () => {
  renderWishlistPage();
});

function renderWishlistPage() {
  const grid = document.getElementById('wishlist-grid');
  const emptyState = document.getElementById('wishlist-empty-state');
  const contentSection = document.getElementById('wishlist-content-section');

  if (!grid) return; // Not on the wishlist page

  const wishlist = getWishlist();

  if (wishlist.length === 0) {
    if (contentSection) contentSection.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (contentSection) contentSection.style.display = 'block';

  // Find products matching the IDs in wishlist
  const wishlistProducts = wishlist
    .map(id => getProductById(id))
    .filter(p => p !== undefined);

  if (wishlistProducts.length === 0) {
    if (contentSection) contentSection.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  // Render cards
  grid.innerHTML = wishlistProducts.map(product => {
    const isSale = product.compareAtPrice && product.compareAtPrice > product.price;
    const saleBadge = isSale ? `<span class="badge--sale">Sale</span>` : '';
    const newBadge = product.isNew ? `<span class="badge--new">New</span>` : '';
    const imageToUse = product.images && product.images[0] ? product.images[0] : 'https://placehold.co/600x800?text=Premium+Fashion';

    return `
      <div class="product-card" style="position: relative;" data-id="${product.id}">
        <!-- Remove button -->
        <button class="remove-wishlist-item" aria-label="Remove Item" style="position: absolute; top: 1rem; right: 1rem; z-index: 10; background: var(--color-surface); padding: 0.5rem; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 50%; box-shadow: var(--shadow-card);">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="var(--color-primary)" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <a href="product.html?id=${product.id}">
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
      </div>
    `;
  }).join('');

  // Attach event handlers to remove buttons
  grid.querySelectorAll('.remove-wishlist-item').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const pId = btn.closest('.product-card').getAttribute('data-id');
      toggleWishlist(pId);
      renderWishlistPage(); // Re-render
    });
  });
}
