/* 
  TEGA'S WORLD - Checkout Form & Paystack Popup Logic
  Handles: Dynamic summary updates, shipping rate calculations, validation,
           and inline Paystack sandbox payment processing.
*/

document.addEventListener('DOMContentLoaded', () => {
  initCheckout();
});

function initCheckout() {
  const activeGrid = document.getElementById('checkout-active-grid');
  const emptyState = document.getElementById('checkout-empty-state');
  
  const cart = getCart();

  if (cart.length === 0) {
    if (activeGrid) activeGrid.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  // Selectors
  const checkoutForm = document.getElementById('checkout-form');
  const summaryList = document.getElementById('checkout-summary-list');
  
  const subtotalEl = document.getElementById('checkout-subtotal');
  const discountRow = document.getElementById('checkout-discount-row');
  const discountPctLabel = document.getElementById('discount-pct-label');
  const discountAmtEl = document.getElementById('checkout-discount-amt');
  const shippingCostEl = document.getElementById('checkout-shipping-cost');
  const grandTotalEl = document.getElementById('checkout-total');
  
  const payBtn = document.getElementById('paystack-submit-btn');
  const shippingRadios = document.querySelectorAll('input[name="shipping-method"]');
  const shippingLabels = document.querySelectorAll('.shipping-option');

  // Load discount state
  const discountPct = parseFloat(sessionStorage.getItem('tega_discount_pct')) || 0;
  const promoCode = sessionStorage.getItem('tega_promo_code') || '';

  // Render items in summary panel
  if (summaryList) {
    summaryList.innerHTML = cart.map(item => {
      const itemTotal = item.price * item.quantity;
      const imageToUse = item.image ? item.image : 'https://placehold.co/600x800?text=Premium+Fashion';
      return `
        <div class="summary-item-row">
          <img src="${imageToUse}" alt="${item.name}">
          <div class="summary-item-details">
            <span class="summary-item-name">${item.name}</span>
            <span class="summary-item-variant">Variant: ${item.variantLabel} &nbsp;&times;&nbsp; ${item.quantity}</span>
          </div>
          <span class="summary-item-total">${formatPrice(itemTotal)}</span>
        </div>
      `;
    }).join('');
  }

  // Shipping flat values
  let currentShippingKobo = 250000; // Lagos default (₦2,500.00)

  // Subtotal details
  const subtotalKobo = getCartTotal();
  let discountKobo = 0;
  if (discountPct > 0) {
    discountKobo = Math.round(subtotalKobo * (discountPct / 100));
  }

  // Complimentary Shipping Logic (above ₦100,000 / 10,000,000 kobo within Nigeria)
  const isEligibleForFreeShipping = subtotalKobo >= 10000000;

  // Calculate & Refresh HTML Displays
  calculateTotals();

  // Watch for radio alterations
  shippingRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      // Toggle selected class outline on labels
      shippingLabels.forEach(lbl => lbl.classList.remove('is-selected'));
      e.target.closest('.shipping-option').classList.add('is-selected');

      // Update cost based on value
      currentShippingKobo = parseInt(e.target.value);
      calculateTotals();
    });
  });

  function calculateTotals() {
    // If eligible for free shipping AND shipping is within Nigeria (Lagos or Other States, not international)
    let shippingToCharge = currentShippingKobo;
    const isNigeriaShipping = currentShippingKobo === 250000 || currentShippingKobo === 500000;
    
    if (isEligibleForFreeShipping && isNigeriaShipping) {
      shippingToCharge = 0;
    }

    const netSubtotal = subtotalKobo - discountKobo;
    const finalTotal = netSubtotal + shippingToCharge;

    // Render Subtotal & Discount row
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalKobo);
    
    if (discountKobo > 0 && discountRow && discountPctLabel && discountAmtEl) {
      discountPctLabel.textContent = discountPct;
      discountAmtEl.textContent = '-' + formatPrice(discountKobo);
      discountRow.style.display = 'flex';
    } else if (discountRow) {
      discountRow.style.display = 'none';
    }

    // Render Shipping Cost
    if (shippingCostEl) {
      if (shippingToCharge === 0 && isEligibleForFreeShipping && isNigeriaShipping) {
        shippingCostEl.textContent = 'FREE (Complimentary)';
        shippingCostEl.style.color = 'var(--color-success)';
        shippingCostEl.style.fontWeight = '600';
      } else {
        shippingCostEl.textContent = formatPrice(shippingToCharge);
        shippingCostEl.style.color = '';
        shippingCostEl.style.fontWeight = '';
      }
    }

    // Render Grand Total
    if (grandTotalEl) grandTotalEl.textContent = formatPrice(finalTotal);
    
    // Store in Session for Paystack checkout callback reference
    sessionStorage.setItem('tega_total_kobo', finalTotal);
    sessionStorage.setItem('tega_shipping_kobo', shippingToCharge);
  }

  // --- Paystack Integration Popup Trigger ---
  if (payBtn) {
    payBtn.addEventListener('click', (e) => {
      e.preventDefault();

      // Form validation check
      if (!checkoutForm.reportValidity()) {
        return; // Validation fails, form displays default tooltips
      }

      payBtn.setAttribute('disabled', 'true');
      payBtn.textContent = 'Opening Payment...';

      const email = document.getElementById('email').value;
      const firstName = document.getElementById('firstname').value;
      const lastName = document.getElementById('lastname').value;
      const phone = document.getElementById('phone').value;
      const address = document.getElementById('address').value;
      const city = document.getElementById('city').value;
      const state = document.getElementById('state').value;
      const apartment = document.getElementById('apartment').value;
      const postal = document.getElementById('postal').value;

      const finalTotalKobo = sessionStorage.getItem('tega_total_kobo');
      const finalShippingKobo = sessionStorage.getItem('tega_shipping_kobo');

      // Paystack setup options
      // Sandbox Public Key is fine to be exposed
      const PAYSTACK_PUB_KEY = 'pk_test_a0d8de0df6085a535cf0887e5b6fa1ea88ecfe3b';

      try {
        const handler = PaystackPop.setup({
          key: PAYSTACK_PUB_KEY,
          email: email,
          amount: parseInt(finalTotalKobo),
          currency: 'NGN',
          ref: 'TW_' + Math.floor(Math.random() * 1000000000 + 1), // unique ref
          metadata: {
            custom_fields: [
              {
                display_name: "Customer Name",
                variable_name: "customer_name",
                value: `${firstName} ${lastName}`
              },
              {
                display_name: "Phone Number",
                variable_name: "phone_number",
                value: phone
              },
              {
                display_name: "Shipping Address",
                variable_name: "shipping_address",
                value: `${address}, ${apartment ? apartment + ', ' : ''}${city}, ${state}, ${postal}`
              }
            ]
          },
          callback: function(response) {
            // Payment success callback
            const orderRecord = {
              ref: response.reference,
              status: 'Paid',
              timestamp: new Date().toISOString(),
              email: email,
              customer: {
                firstName,
                lastName,
                phone,
                address,
                apartment,
                city,
                state,
                postal
              },
              items: cart,
              subtotalKobo: subtotalKobo,
              discountKobo: discountKobo,
              shippingKobo: parseInt(finalShippingKobo),
              totalKobo: parseInt(finalTotalKobo),
              promoCode: promoCode
            };

            // Save order into client storage history
            saveOrderToHistory(orderRecord);

            // Clear session cart
            clearCart();
            sessionStorage.removeItem('tega_promo_code');
            sessionStorage.removeItem('tega_discount_pct');

            // Redirect
            window.location.href = `confirmation.html?ref=${response.reference}`;
          },
          onClose: function() {
            // Payment closed callback
            payBtn.removeAttribute('disabled');
            payBtn.textContent = 'Pay Now (Paystack)';
            alert('Payment transaction closed by customer.');
          }
        });

        handler.openIframe();

      } catch (err) {
        console.error('Paystack failed to load', err);
        payBtn.removeAttribute('disabled');
        payBtn.textContent = 'Pay Now (Paystack)';
        alert('Payment gateway failed to initialize. Please check network connection.');
      }
    });
  }

  // Saves completed transaction to localStorage orders array for client accounts lookup
  function saveOrderToHistory(order) {
    try {
      const orders = JSON.parse(localStorage.getItem('tega_orders')) || [];
      orders.unshift(order); // Put new order at the beginning
      localStorage.setItem('tega_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to write order history', e);
    }
  }
}
