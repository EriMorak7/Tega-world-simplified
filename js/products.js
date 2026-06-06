/* 
  TEGA'S WORLD - Products Catalog Data
  Serves as the database for the shop.
  Prices are stored in kobo (1 Naira = 100 kobo) as required by Paystack API.
*/

const PRODUCTS = [
  {
    id: "silk-midi-dress",
    name: "Aisha Silk Midi Dress",
    category: "dresses",
    price: 8500000,           // ₦85,000.00
    compareAtPrice: 10500000, // ₦105,000.00 (Sale compare price)
    description: "An elegant, flowy midi dress crafted from 100% premium mulberry silk. Featuring a flattering cowl neck, adjustable cross-back spaghetti straps, and a thigh-high slit, the Aisha dress embodies contemporary Nigerian luxury.",
    fabric: "100% pure silk satin",
    care: "Dry clean only. Iron on low heat inside out.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "XS", color: "Bronze Gold", stock: 3 },
      { size: "S",  color: "Bronze Gold", stock: 5 },
      { size: "M",  color: "Bronze Gold", stock: 2 },
      { size: "L",  color: "Bronze Gold", stock: 0 }, // Out of stock
      { size: "S",  color: "Midnight Black", stock: 4 },
      { size: "M",  color: "Midnight Black", stock: 6 }
    ],
    featured: true,
    isNew: false,
    tags: ["silk", "dress", "midi", "luxury"]
  },
  {
    id: "ankara-crop-blazer",
    name: "Sade Ankara Crop Blazer",
    category: "outerwear",
    price: 6500000,           // ₦65,000.00
    compareAtPrice: null,
    description: "Make a statement in the Sade Crop Blazer. Tailored to perfection, it features hand-selected premium wax print Ankara panels, padded shoulders for a structured silhouette, and detailed gold-embroidered lapels.",
    fabric: "100% Cotton Ankara Wax Print with Silk Lining",
    care: "Hand wash cold with mild detergent or dry clean. Do not bleach.",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "S",  color: "Indigo Sunrise", stock: 2 },
      { size: "M",  color: "Indigo Sunrise", stock: 4 },
      { size: "L",  color: "Indigo Sunrise", stock: 3 },
      { size: "XL", color: "Indigo Sunrise", stock: 1 }
    ],
    featured: true,
    isNew: true,
    tags: ["ankara", "blazer", "crop", "jacket"]
  },
  {
    id: "adire-wrap-dress",
    name: "Tiwa Adire Wrap Dress",
    category: "dresses",
    price: 7800000,           // ₦78,000.00
    compareAtPrice: 9000000,  // ₦90,000.00
    description: "The Tiwa Wrap Dress is hand-dyed using traditional Yoruba indigo tie-resist techniques in Abeokuta, Nigeria. Its adjustable wrap tie design contours beautifully to all body shapes, presenting a modern twist on classic heritage textiles.",
    fabric: "100% Premium Cotton Brocade / Silk Adire Mix",
    care: "Dry clean only. Wash separately by hand if needed. Colors may slightly transfer due to artisanal hand-dying.",
    images: [
      "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "XS", color: "Indigo Wave", stock: 1 },
      { size: "S",  color: "Indigo Wave", stock: 4 },
      { size: "M",  color: "Indigo Wave", stock: 3 },
      { size: "L",  color: "Indigo Wave", stock: 2 }
    ],
    featured: true,
    isNew: false,
    tags: ["adire", "wrap", "dress", "indigo"]
  },
  {
    id: "linen-coord-set",
    name: "Fola Linen Co-ord Set",
    category: "sets",
    price: 9500000,           // ₦95,000.00
    compareAtPrice: null,
    description: "Breathe luxury into warm-weather styling. This set includes an oversized button-down shirt and relaxed-fit wide-leg trousers, made from ultra-soft washed European flax linen. Perfect for lounging in Victoria Island or brunching in London.",
    fabric: "100% Washed Linen",
    care: "Machine wash cold on gentle cycle. Hang dry. Iron warm while slightly damp.",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "S",  color: "Oatmeal Beige", stock: 5 },
      { size: "M",  color: "Oatmeal Beige", stock: 5 },
      { size: "L",  color: "Oatmeal Beige", stock: 3 },
      { size: "S",  color: "Sage Green",    stock: 0 }, // Out of stock
      { size: "M",  color: "Sage Green",    stock: 2 }
    ],
    featured: false,
    isNew: true,
    tags: ["linen", "set", "coord", "pants"]
  },
  {
    id: "gold-statement-cuff",
    name: "Oya Gold Statement Cuff",
    category: "accessories",
    price: 3200000,           // ₦32,000.00
    compareAtPrice: 3800000,  // ₦38,000.00
    description: "An architectural, high-polish brass cuff bracelet inspired by classic West African metalwork. Meticulously handcrafted by local artisans, it fits snugly around the wrist to instantly elevate any simple look.",
    fabric: "18k Gold Plated Brass",
    care: "Wipe with a clean, dry microfiber cloth. Avoid direct contact with perfume and water.",
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "One Size", color: "Polished Gold", stock: 12 }
    ],
    featured: false,
    isNew: false,
    tags: ["jewelry", "brass", "gold", "cuff"]
  },
  {
    id: "aso-oke-bucket-hat",
    name: "Tunde Aso-Oke Bucket Hat",
    category: "accessories",
    price: 2500000,           // ₦25,000.00
    compareAtPrice: null,
    description: "A street-style staple reimagined in heritage fabrics. Reversible bucket hat crafted using hand-loomed metallic thread Aso-Oke panels on one side, and structured twill denim on the other.",
    fabric: "50% Loomed Cotton Aso-Oke, 50% Indigo Twill Denim",
    care: "Spot clean with damp cloth only.",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "S/M", color: "Midnight Gold Stripe", stock: 4 },
      { size: "M/L", color: "Midnight Gold Stripe", stock: 5 }
    ],
    featured: false,
    isNew: true,
    tags: ["hat", "asooke", "bucket", "cap"]
  },
  {
    id: "boubou-kaftan",
    name: "Simi Boubou Silk Kaftan",
    category: "dresses",
    price: 9000000,           // ₦90,000.00
    compareAtPrice: null,
    description: "Unapologetically glamorous. The Simi Boubou features a grand, flowing shape in lightweight tie-dyed silk. Trimmed with hand-stitched traditional Hausa embroidery around the neck and sleeves, this kaftan commands attention.",
    fabric: "100% Habotai Silk",
    care: "Dry clean only.",
    images: [
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "Free Size", color: "Sunset Ochre", stock: 8 },
      { size: "Free Size", color: "Ocean Indigo", stock: 6 }
    ],
    featured: false,
    isNew: false,
    tags: ["boubou", "kaftan", "silk", "dress"]
  },
  {
    id: "tailored-trench-coat",
    name: "Yemi Ankara Trench Coat",
    category: "outerwear",
    price: 12000000,          // ₦120,000.00
    compareAtPrice: 14000000, // ₦140,000.00
    description: "An structural statement outerwear piece that merges British military tailoring with bold Yoruba textile traditions. The Yemi Trench Coat includes dynamic storm flaps, an adjustable buckled belt, and is fully wind-resistant.",
    fabric: "Heavyweight Cotton Drill with Ankara Wax Trims",
    care: "Dry clean only. Dry flat.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80"
    ],
    variants: [
      { size: "M", color: "Forest Green Combo", stock: 3 },
      { size: "L", color: "Forest Green Combo", stock: 2 },
      { size: "XL", color: "Forest Green Combo", stock: 2 }
    ],
    featured: true,
    isNew: false,
    tags: ["trench", "coat", "outerwear", "jacket"]
  }
];

// Helper Functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getProductsByCategory(cat) {
  return cat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.featured);
}

function formatPrice(kobo) {
  return '₦' + (kobo / 100).toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

