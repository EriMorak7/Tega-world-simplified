/* 
  TEGA'S WORLD - Journal (Blog) Database & Logic
  Defines post contents and manages listing views and single view templates.
*/

const BLOG_POSTS = [
  {
    id: "preservation-of-adire-dye-craft",
    title: "Preserving the Abeokuta Adire Dyeing Pits",
    category: "Heritage",
    date: "May 28, 2026",
    excerpt: "Exploring the multi-generational Yoruba tie-resist indigo dyers preserving ancient organic vat chemistry under modern textile industrial pressures.",
    image: "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&w=800&q=80",
    content: `
      <p>In the heart of Abeokuta, Ogun State, the air is heavy with the sharp, earthy tang of indigo. For centuries, this historic city has been the epicenter of Adire—the traditional Yoruba tie-resist dyed cloth. Here, local women known as Iya Adire tend to deep earthen pits containing fermented indigo leaves, ash water, and local catalyst compounds. This ancient organic vat chemistry is a delicate, living art form.</p>
      <p>Today, this slow craft faces significant pressures. Cheaper, synthetic chemical dyes imported from abroad flood local markets, mimicking the patterns of Adire but lacking the depth of tone, biological safety, and wear longevity of organic indigo. At Tega's World, we are dedicated to securing fair artisanal wages for dye makers, guaranteeing that Abeokuta's dyeing pits continue to bubble with indigo dye.</p>
      <blockquote>"Adire is not just a pattern on cloth; it is the history of Yoruba symbols and textile wisdom, hand-inscribed into every yard."</blockquote>
      <p>Each Tiwa wrap dress and Simi Boubou we create is a canvas of this partnership. When you wear our hand-dyed pieces, you are keeping a historic textile heritage alive for future generations.</p>
    `
  },
  {
    id: "perfect-styling-for-coord-sets",
    title: "How to Style Linen Co-ords: From Lagos to London",
    category: "Styling Edits",
    date: "April 15, 2026",
    excerpt: "Unlocking structured ease. The ultimate styling guide to wearing relaxed washed linen coordinates from hot West African afternoons to breezy European dinners.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    content: `
      <p>Coord sets have transitioned from casual lounge options to elevated luxury staples. The beauty of coordinates lies in their modular flexibility: effortlessly styled as a single uniform, or broken down into separate statements. Our Fola Washed Linen Co-ord represents this versatility.</p>
      <p>To style the linen co-ord for a warm Lagos day, pair the relaxed trouser set with flat leather slides, minimalist gold cuff bracelets, and a woven tote bag. Keep the button-down shirt unbuttoned over a ribbed tank top for maximum airflow.</p>
      <p>As you transition to cooler cities like London, layer the set under a tailored trench coat, swapping sandals for leather loafers or clean white sneakers. The high-grade flax linen weave offers thermal properties, staying breathable in heat while trapping mild warmth when layered.</p>
    `
  },
  {
    id: "aso-oke-heritage-and-modern-streetwear",
    title: "Aso-Oke: Reimagining Traditional Weaves as Streetwear Staples",
    category: "Craftsmanship",
    date: "March 10, 2026",
    excerpt: "How we repurpose the heavy, metallic-threaded hand-loomed cloth of Yoruba ceremonies into contemporary reversible bucket hats and structured details.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    content: `
      <p>Historically, Aso-Oke (literally meaning 'top cloth' or high-status fabric) is a hand-loomed cloth woven by Yoruba artisans. Historically reserved for coronation events, wedding ceremonies, and chieftancy installations, its dense cotton threads and interwoven metallic lurex fibers make it highly durable and stiff.</p>
      <p>We believe heritage fabrics shouldn't only sit in ceremonial wardrobes. By blending hand-loomed Aso-Oke with structured indigo twill denim, we created our reversible Tunde Bucket Hat. This accessory merges streetwear vibes with authentic ceremonial heritage weaves.</p>
      <p>This intersection brings Yoruba textile history directly into everyday wear. It challenges the boundaries of where luxury fashion starts and street fashion ends.</p>
    `
  }
];

function getBlogPostById(id) {
  return BLOG_POSTS.find(post => post.id === id);
}

// Blog list loading
function renderBlogList() {
  const container = document.getElementById('blog-posts-container');
  if (!container) return;

  container.innerHTML = BLOG_POSTS.map(post => `
    <article class="blog-card" style="display: flex; flex-direction: column; background: var(--color-surface-card); border: 1px solid var(--color-border);">
      <a href="blog-post.html?id=${post.id}" style="display: block; aspect-ratio: 16/10; overflow: hidden; background-color: #EFECE9;">
        <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 100%; object-fit: cover; transition: transform var(--duration-mid);" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">
      </a>
      <div style="padding: var(--gap-lg); display: flex; flex-direction: column; gap: var(--gap-sm); flex: 1;">
        <div style="display: flex; gap: var(--gap-md); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-text-muted);">
          <span>${post.category}</span>
          <span>&bull;</span>
          <span>${post.date}</span>
        </div>
        <h2 style="font-size: 1.4rem; font-weight: 500; font-family: var(--font-heading);"><a href="blog-post.html?id=${post.id}">${post.title}</a></h2>
        <p style="font-size: 0.9rem; color: var(--color-text-muted); flex: 1;">${post.excerpt}</p>
        <a href="blog-post.html?id=${post.id}" style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; text-decoration: underline; color: var(--color-accent); margin-top: var(--gap-sm);">Read Article</a>
      </div>
    </article>
  `).join('');
}

// Blog post detail loading
function renderBlogPost() {
  const postArea = document.getElementById('blog-post-detail');
  const notFoundArea = document.getElementById('blog-post-not-found');

  if (!postArea) return;

  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id');
  const post = getBlogPostById(postId);

  if (!post) {
    postArea.style.display = 'none';
    if (notFoundArea) notFoundArea.style.display = 'block';
    return;
  }

  if (notFoundArea) notFoundArea.style.display = 'none';
  postArea.style.display = 'block';

  // Populate data
  document.getElementById('post-title').textContent = post.title;
  document.getElementById('post-category').textContent = post.category;
  document.getElementById('post-date').textContent = post.date;
  
  const heroImg = document.getElementById('post-hero-image');
  if (heroImg) heroImg.src = post.image;
  
  const contentEl = document.getElementById('post-body-content');
  if (contentEl) contentEl.innerHTML = post.content;
  
  const breadcrumbCurrent = document.getElementById('blog-breadcrumb-current');
  if (breadcrumbCurrent) breadcrumbCurrent.textContent = post.title;
}

// Dom triggers
document.addEventListener('DOMContentLoaded', () => {
  renderBlogList();
  renderBlogPost();
});

