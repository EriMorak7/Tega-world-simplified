const REVIEWS = [
  {
    name: "Funmilayo A.",
    isVerified: true,
    rating: 5,
    date: "June 2, 2026",
    product: "Aisha Silk Midi Dress / Bronze Gold",
    body: "The silk quality is top-tier. Heavy drape, beautiful golden bronze reflection under sunlight. Sizing was spot on. I ordered M based on the guide, and it fits perfectly around the bust. Delivery was fast inside Lagos."
  },
  {
    name: "Yemi O.",
    isVerified: true,
    rating: 5,
    date: "May 14, 2026",
    product: "Sade Ankara Crop Blazer / Indigo Sunrise",
    body: "Perfect structured tailoring on the shoulders. I wear it over a plain black silk slip dress and it instantly transforms the outfit. The Ankara wax patterns are beautifully centered. I love it."
  },
  {
    name: "Tobi D.",
    isVerified: true,
    rating: 4,
    date: "April 28, 2026",
    product: "Tiwa Adire Wrap Dress / Indigo Wave",
    body: "The hand-dyed indigo work is authentic. Be careful during the first dry cleaning wash as a small amount of dye transfers—this is expected for artisanal tie-dye. The fit is great and adjustable. Highly recommend."
  },
  {
    name: "Emeka K.",
    isVerified: true,
    rating: 5,
    date: "March 19, 2026",
    product: "Tunde Aso-Oke Bucket Hat / Midnight Gold Stripe",
    body: "Very cool concept. One side is heavy ceremonial Aso-Oke that catches light, other side is plain dark denim. Fit is comfortable. Great statement streetwear accessory."
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('reviews-feed-container');
  if (!container) return;

  container.innerHTML = REVIEWS.map(review => {
    const stars = '&#9733;'.repeat(review.rating) + '&#9734;'.repeat(5 - review.rating);
    const verifiedBadge = review.isVerified ? '<span class="verified-badge">Verified Buyer</span>' : '';
    
    return `
      <article class="review-item">
        <div class="review-item__header">
          <div>
            <div class="reviewer-name">${review.name} ${verifiedBadge}</div>
            <div class="star-rating">${stars}</div>
          </div>
          <span class="review-item__date">${review.date}</span>
        </div>
        <div class="review-item__product">Purchased: ${review.product}</div>
        <p>"${review.body}"</p>
      </article>
    `;
  }).join('');
});
