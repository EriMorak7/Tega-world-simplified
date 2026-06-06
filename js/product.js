/* 
  TEGA'S WORLD - Product Detail Page Logic
  Handles: URL parsing, gallery slider, image zoom overlay, nested variant selection, accordions,
           wishlist localStorage integration, cart additions, and visual notifications.
*/

document.addEventListener('DOMContentLoaded', () => {
  initProductPage();
});

function initProductPage() {
  // Parse Product ID from URL
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = getProductById(productId);

  // Containers
  const detailArea = document.getElementById('product-detail-area');
  const notFoundArea = document.getElementById('product-not-found');

  if (!product) {
    if (detailArea) detailArea.style.display = 'none';
    if (notFoundArea) notFoundArea.style.display = 'block';
    return;
  }

  // State Management
  let selectedColor = null;
  let selectedSize = null;
  let currentQty = 1;

  // Selectors
  const breadcrumbCurrent = document.getElementById('breadcrumb-current');
  const titleEl = document.getElementById('detail-title');
  const priceEl = document.getElementById('detail-price');
  const comparePriceEl = document.getElementById('detail-compare-price');
  const descEl = document.getElementById('detail-description');
  
  const mainImage = document.getElementById('main-product-image');
  const mainImageContainer = document.getElementById('main-image-container');
  const thumbnailRow = document.getElementById('thumbnail-row');
  
  const colorOptionsContainer = document.getElementById('color-options-container');
  const sizeOptionsContainer = document.getElementById('size-options-container');
  
  const colorLabel = document.getElementById('selected-color-label');
  const sizeLabel = document.getElementById('selected-size-label');

  const qtyDecrementBtn = document.getElementById('qty-decrement-btn');
  const qtyIncrementBtn = document.getElementById('qty-increment-btn');
  const qtyNumber = document.getElementById('qty-number');
  
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  const wishlistToggleBtn = document.getElementById('wishlist-toggle-btn');
  
  const fabricEl = document.getElementById('detail-fabric');
  const careEl = document.getElementById('detail-care');

  // Zoom selectors
  const zoomOverlay = document.getElementById('zoom-overlay');
  const zoomOverlayImg = document.getElementById('zoom-overlay-img');

  // Accordion selectors
  const accordions = document.querySelectorAll('.accordion');

  // --- Populate Basic Product Content ---
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = product.name;
  if (titleEl) titleEl.textContent = product.name;
  if (descEl) descEl.textContent = product.description;
  if (fabricEl) fabricEl.innerHTML = `<p>${product.fabric}</p>`;
  if (careEl) careEl.innerHTML = `<p>${product.care}</p>`;

  // Prices
  if (priceEl) priceEl.textContent = formatPrice(product.price);
  if (comparePriceEl) {
    if (product.compareAtPrice && product.compareAtPrice > product.price) {
      comparePriceEl.textContent = formatPrice(product.compareAtPrice);
      comparePriceEl.style.display = 'inline';
    } else {
      comparePriceEl.style.display = 'none';
    }
  }

  // --- Populate Gallery ---
  if (product.images && product.images.length > 0) {
    if (mainImage) mainImage.src = product.images[0];
    if (thumbnailRow) {
      thumbnailRow.innerHTML = product.images.map((imgUrl, idx) => `
        <img class="thumbnail ${idx === 0 ? 'is-active' : ''}" src="${imgUrl}" alt="${product.name} view ${idx + 1}" data-index="${idx}">
      `).join('');

      // Add thumbnail click event
      const thumbs = thumbnailRow.querySelectorAll('.thumbnail');
      thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
          thumbs.forEach(t => t.classList.remove('is-active'));
          thumb.classList.add('is-active');
          if (mainImage) {
            mainImage.src = thumb.src;
          }
        });
      });
    }
  }

  // Image Zoom Modal toggle
  if (mainImageContainer && zoomOverlay && zoomOverlayImg) {
    mainImageContainer.addEventListener('click', () => {
      zoomOverlayImg.src = mainImage.src;
      zoomOverlay.style.display = 'flex';
    });

    zoomOverlay.addEventListener('click', () => {
      zoomOverlay.style.display = 'none';
    });
  }

  // --- Populate Variant Buttons ---
  // Get list of unique colors and sizes
  const uniqueColors = [...new Set(product.variants.map(v => v.color))];
  const uniqueSizes = [...new Set(product.variants.map(v => v.size))];

  // Render colors
  if (colorOptionsContainer) {
    colorOptionsContainer.innerHTML = uniqueColors.map(c => `
      <button class="variant-btn" data-color="${c}">${c}</button>
    `).join('');

    const colorBtns = colorOptionsContainer.querySelectorAll('.variant-btn');
    colorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        colorBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedColor = btn.getAttribute('data-color');
        if (colorLabel) colorLabel.textContent = selectedColor;
        
        // Reset selected size when color changes to avoid invalid stock choices
        selectedSize = null;
        if (sizeLabel) sizeLabel.textContent = 'Select Size';
        
        updateSizeButtonsAvailability();
        updateCheckoutActions();
      });
    });
  }

  // Render sizes (initially all enabled)
  if (sizeOptionsContainer) {
    sizeOptionsContainer.innerHTML = uniqueSizes.map(s => `
      <button class="variant-btn" data-size="${s}">${s}</button>
    `).join('');

    const sizeBtns = sizeOptionsContainer.querySelectorAll('.variant-btn');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('is-out-of-stock')) return;
        
        sizeBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedSize = btn.getAttribute('data-size');
        if (sizeLabel) sizeLabel.textContent = selectedSize;
        
        currentQty = 1;
        if (qtyNumber) qtyNumber.textContent = currentQty;
        
        updateCheckoutActions();
      });
    });
  }

  // Update Size Buttons Availability based on Selected Color
  function updateSizeButtonsAvailability() {
    const sizeBtns = sizeOptionsContainer.querySelectorAll('.variant-btn');
    sizeBtns.forEach(btn => {
      const sizeVal = btn.getAttribute('data-size');
      // Find matching variant
      const match = product.variants.find(v => v.color === selectedColor && v.size === sizeVal);
      
      btn.classList.remove('is-active');
      if (!match || match.stock === 0) {
        btn.classList.add('is-out-of-stock');
      } else {
        btn.classList.remove('is-out-of-stock');
      }
    });
  }

  // --- Quantity Controller Events ---
  if (qtyDecrementBtn && qtyIncrementBtn && qtyNumber) {
    qtyDecrementBtn.addEventListener('click', () => {
      if (currentQty > 1) {
        currentQty--;
        qtyNumber.textContent = currentQty;
      }
    });

    qtyIncrementBtn.addEventListener('click', () => {
      const maxStock = getSelectedVariantStock();
      if (currentQty < maxStock) {
        currentQty++;
        qtyNumber.textContent = currentQty;
      }
    });
  }

  function getSelectedVariantStock() {
    if (!selectedColor || !selectedSize) return 1;
    const match = product.variants.find(v => v.color === selectedColor && v.size === selectedSize);
    return match ? match.stock : 0;
  }

  // Update Add to Cart Button Status
  function updateCheckoutActions() {
    if (selectedColor && selectedSize) {
      const maxStock = getSelectedVariantStock();
      if (maxStock > 0) {
        addToCartBtn.removeAttribute('disabled');
        addToCartBtn.textContent = 'Add to Cart';
      } else {
        addToCartBtn.setAttribute('disabled', 'true');
        addToCartBtn.textContent = 'Out of Stock';
      }
    } else {
      addToCartBtn.setAttribute('disabled', 'true');
      addToCartBtn.textContent = 'Select Variant';
    }
  }

  // --- Accordion Logic ---
  accordions.forEach(accordion => {
    const header = accordion.querySelector('.accordion__header');
    const body = accordion.querySelector('.accordion__body');
    
    if (header && body) {
      header.addEventListener('click', () => {
        const isOpen = accordion.classList.contains('is-open');
        
        // Close other open accordions
        accordions.forEach(acc => {
          acc.classList.remove('is-open');
          acc.querySelector('.accordion__body').style.maxHeight = null;
        });

        if (!isOpen) {
          accordion.classList.add('is-open');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    }
  });

  // --- Wishlist localStorage Handling ---
  let wishlist = JSON.parse(localStorage.getItem('tega_wishlist')) || [];
  updateWishlistButtonUI();

  if (wishlistToggleBtn) {
    wishlistToggleBtn.addEventListener('click', () => {
      wishlist = JSON.parse(localStorage.getItem('tega_wishlist')) || [];
      const index = wishlist.indexOf(productId);
      if (index > -1) {
        // Remove from wishlist
        wishlist.splice(index, 1);
        showToast('Removed from wishlist');
      } else {
        // Add to wishlist
        wishlist.push(productId);
        showToast('Added to wishlist');
      }
      localStorage.setItem('tega_wishlist', JSON.stringify(wishlist));
      updateWishlistButtonUI();
    });
  }

  function updateWishlistButtonUI() {
    if (!wishlistToggleBtn) return;
    wishlist = JSON.parse(localStorage.getItem('tega_wishlist')) || [];
    if (wishlist.includes(productId)) {
      wishlistToggleBtn.classList.add('is-active');
      wishlistToggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        Wishlisted
      `;
    } else {
      wishlistToggleBtn.classList.remove('is-active');
      wishlistToggleBtn.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        Add to Wishlist
      `;
    }
  }

  // --- Add to Cart Logic ---
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      if (!selectedColor || !selectedSize) return;

      const variantKey = `${selectedSize}-${selectedColor}`;
      const variantLabel = `${selectedSize} / ${selectedColor}`;
      const maxStock = getSelectedVariantStock();

      const msg = addToCart(product, variantKey, variantLabel, currentQty, maxStock);
      showToast(msg);
    });
  }

  // --- Helper Toast message toggle ---
  let toastTimeout;
  function showToast(message) {
    const toast = document.getElementById('toast-msg');
    if (!toast) return;

    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.style.display = 'block';
    toast.classList.remove('is-hiding');

    toastTimeout = setTimeout(() => {
      toast.classList.add('is-hiding');
      setTimeout(() => {
        toast.style.display = 'none';
        toast.classList.remove('is-hiding');
      }, 350); // matches CSS mid animation duration
    }, 2500);
  }
}
