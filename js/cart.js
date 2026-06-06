/* 
  TEGA'S WORLD - Cart Module API
  Contains core CRUD functions to interact with the shopping cart stored in localStorage.
*/

const CART_STORAGE_KEY = 'tega_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
  } catch (e) {
    console.error('Failed to parse cart storage', e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    // Trigger badge updates
    if (window.updateCartBadgeGlobal) {
      window.updateCartBadgeGlobal();
    }
  } catch (e) {
    console.error('Failed to save cart storage', e);
  }
}

function addToCart(product, variantKey, variantLabel, currentQty, maxStock) {
  let cart = getCart();
  const existingItemIndex = cart.findIndex(item => item.productId === product.id && item.variantKey === variantKey);
  
  if (existingItemIndex > -1) {
    const newQty = cart[existingItemIndex].quantity + currentQty;
    if (newQty <= maxStock) {
      cart[existingItemIndex].quantity = newQty;
      saveCart(cart);
      return `Increased quantity in cart!`;
    } else {
      cart[existingItemIndex].quantity = maxStock;
      saveCart(cart);
      return `Added max available stock limit (${maxStock})!`;
    }
  } else {
    cart.push({
      productId: product.id,
      variantKey: variantKey,
      name: product.name,
      variantLabel: variantLabel,
      price: product.price,
      compareAtPrice: product.compareAtPrice || null,
      quantity: currentQty,
      image: product.images && product.images.length > 0 ? product.images[0] : null,
      maxStock: maxStock
    });
    saveCart(cart);
    return 'Added to cart!';
  }
}

function removeFromCart(productId, variantKey) {
  let cart = getCart();
  cart = cart.filter(item => !(item.productId === productId && item.variantKey === variantKey));
  saveCart(cart);
}

function updateQuantity(productId, variantKey, qty) {
  const cart = getCart();
  const index = cart.findIndex(item => item.productId === productId && item.variantKey === variantKey);
  
  if (index > -1) {
    // Constraint check
    const maxStock = cart[index].maxStock || 10;
    const clampedQty = Math.max(1, Math.min(qty, maxStock));
    cart[index].quantity = clampedQty;
    saveCart(cart);
    return clampedQty;
  }
  return 0;
}

function getCartTotal() {
  let cart = getCart();
  return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((acc, item) => acc + item.quantity, 0);
}

function clearCart() {
  saveCart([]);
  sessionStorage.removeItem('tega_discount_pct');
  sessionStorage.removeItem('tega_promo_code');
}
