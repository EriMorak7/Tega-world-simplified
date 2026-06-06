/* 
  TEGA'S WORLD - Local Account Order History Logic
  Reads and displays order records stored in localStorage on the customer profile page.
*/

document.addEventListener('DOMContentLoaded', () => {
  initAccountPage();
});

function initAccountPage() {
  const container = document.getElementById('orders-history-container');
  const clearBtn = document.getElementById('clear-history-btn');

  if (!container) return;

  renderOrderHistory();

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete your order history log from this browser?')) {
        localStorage.removeItem('tega_orders');
        renderOrderHistory();
      }
    });
  }

  function renderOrderHistory() {
    const orders = JSON.parse(localStorage.getItem('tega_orders')) || [];

    if (orders.length === 0) {
      if (clearBtn) clearBtn.style.display = 'none';
      container.innerHTML = `
        <div class="empty-history">
          <p style="margin-bottom: var(--gap-md);">No order records found on this device browser.</p>
          <a href="shop.html" class="btn btn--primary" style="padding: 0.75rem 1.5rem; font-size: 0.8rem;">Browse Products</a>
        </div>
      `;
      return;
    }

    if (clearBtn) clearBtn.style.display = 'block';

    container.innerHTML = orders.map(order => {
      const itemsListHtml = order.items.map(item => `
        <div class="history-item-row">
          <span>${item.name} (${item.variantLabel}) &nbsp;&times;&nbsp; ${item.quantity}</span>
          <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
      `).join('');

      const hasDiscount = order.discountKobo && order.discountKobo > 0;
      const discountRowHtml = hasDiscount 
        ? `<div class="history-item-row" style="color: var(--color-success);">
             <span>Promo Code Discount</span>
             <span>-${formatPrice(order.discountKobo)}</span>
           </div>`
        : '';

      const shippingLabel = order.shippingKobo === 0 ? 'FREE' : formatPrice(order.shippingKobo);
      const deliveryAddress = order.customer 
        ? `${order.customer.address}, ${order.customer.city}, ${order.customer.state}`
        : 'Not recorded';

      return `
        <article class="history-card">
          <div class="history-card__header">
            <div>
              <span class="history-card__ref">${order.ref}</span>
              <div class="history-card__date">${new Date(order.timestamp).toLocaleString()}</div>
            </div>
            <div>
              <span class="history-card__status">${order.status || 'Paid'}</span>
            </div>
          </div>

          <div style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: var(--gap-md);">
            <strong>Ship to:</strong> ${deliveryAddress}
          </div>

          <div class="history-items">
            ${itemsListHtml}
            ${discountRowHtml}
            <div class="history-item-row" style="color: var(--color-text-muted);">
              <span>Shipping Fee</span>
              <span>${shippingLabel}</span>
            </div>
          </div>

          <div class="history-card__total-row">
            <span>Total Paid</span>
            <span>${formatPrice(order.totalKobo)}</span>
          </div>
          
          <div style="margin-top: var(--gap-md); padding-top: var(--gap-md); border-top: 1px solid var(--color-border); text-align: right;">
            <button class="btn btn--secondary track-order-btn" data-ref="${order.ref}" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Track Delivery</button>
          </div>
        </article>
      `;
    }).join('');

    // Bind Tracking Stub Buttons
    const trackBtns = container.querySelectorAll('.track-order-btn');
    trackBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const ref = e.target.getAttribute('data-ref');
        alert(`Tracking integration stub for Order ${ref}.\n\nCourier API calls (e.g., DHL, GIG Logistics, Sendbox) require a backend. This is a clear extension point.`);
      });
    });
  }
}
