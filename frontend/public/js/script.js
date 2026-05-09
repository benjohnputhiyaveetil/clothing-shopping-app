const API_URL = '/api';
let allCategories = [];

/**
 * Scroll fade-up animation logic
 */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

function initAnimations() {
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

// Testimonial Slider Auto-Scroll
let sliderInterval;
function initAutoSlider() {
  const slider = document.getElementById('testimonials-grid');
  if (!slider) return;

  if (sliderInterval) clearInterval(sliderInterval);
  
  sliderInterval = setInterval(() => {
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    if (slider.scrollLeft >= maxScroll - 10) {
      slider.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      slider.scrollBy({ left: 400, behavior: 'smooth' });
    }
  }, 4000); // Slide every 4 seconds

  // Pause on hover
  slider.onmouseenter = () => clearInterval(sliderInterval);
  slider.onmouseleave = () => initAutoSlider();
}

function scrollSlider(direction) {
  const slider = document.getElementById('testimonials-grid');
  if (!slider) return;
  const scrollAmount = 400; 
  slider.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

// Enquire via WhatsApp
function enquire(name, customNote = '') {
  let text = `Hi Suthali Export! I am interested in ${name}. Please share pricing and MOQ details.`;
  if (customNote.trim()) {
    text += `\n\n${customNote.trim()}`;
  }
  const msg = encodeURIComponent(text);
  window.open('https://wa.me/918714633455?text=' + msg, '_blank');
}

// Enquire via Email (Client Side Mailto)
function enquireEmail(name, customNote = '') {
  const subject = encodeURIComponent(`Wholesale Enquiry: ${name}`);
  let body = `Hi Suthali Export,\n\nI am interested in ${name}.\n\n${customNote.trim()}\n\nPlease share the formal quotation and delivery timeline.\n\nRegards,`;
  const mailtoUrl = `mailto:rishanrihan04@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
}

// Product Detail Modal Logic
function changeQty(delta) {
  const input = document.getElementById('detail-qty');
  if (!input) return;
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  input.value = val;
}

async function showProductDetail(id) {
  const modal = document.getElementById('detail-modal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  try {
    const res = await fetch(`${API_URL}/products/${id}`);
    const json = await res.json();
    if (json.success) {
      const p = json.data;
      const img = p.images && p.images[0] ? p.images[0] : 'images/saree.png';
      const src = img.startsWith('http') ? img : (img.startsWith('/uploads') ? `${window.location.origin}${img}` : img);

      const imgContainer = document.getElementById('detail-img-container');
      const catEl = document.getElementById('detail-category');
      const titleEl = document.getElementById('detail-title');
      const priceEl = document.getElementById('detail-price');
      const descEl = document.getElementById('detail-desc');
      const fabricEl = document.getElementById('detail-fabric');
      const moqEl = document.getElementById('detail-moq');
      const stockEl = document.getElementById('detail-stock');
      
      const quickWaBtn = document.getElementById('quick-wa-btn');
      const submitBtn = document.getElementById('detail-submit-btn');

      if (imgContainer) imgContainer.innerHTML = `<img src="${src}" class="detail-main-img" alt="${p.name}">`;
      if (catEl) catEl.textContent = p.category;
      if (titleEl) titleEl.textContent = p.name;
      if (priceEl) priceEl.innerHTML = `<span>₹${p.price}</span> <span class="usd">($${p.priceUSD || '--'})</span>`;
      if (descEl) descEl.textContent = p.description || 'No description available.';
      if (fabricEl) fabricEl.textContent = p.fabric || 'Premium Blend';
      if (moqEl) moqEl.textContent = p.moq ? `${p.moq} Pieces` : '10 Pieces';

      const isOut = !p.isActive || p.stock <= 0;
      if (stockEl) {
        stockEl.textContent = isOut ? 'Out of Stock' : 'In Stock';
        stockEl.style.color = isOut ? '#d9534f' : '#28a745';
      }
      
      const getOrderInfo = () => {
        const qty = document.getElementById('detail-qty')?.value || p.moq || 10;
        const size = document.querySelector('.size-btn.active')?.getAttribute('data-size') || 'L';
        const notes = document.getElementById('detail-notes')?.value || '';
        let info = `Quantity: ${qty} | Size: ${size}`;
        if (notes.trim()) info += `\nNotes: ${notes.trim()}`;
        return info;
      };

      // Size Button Logic
      const sizeBtns = document.querySelectorAll('.size-btn');
      sizeBtns.forEach(btn => {
        btn.onclick = () => {
          sizeBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        };
      });

      // Default size logic
      sizeBtns.forEach(b => b.classList.remove('active'));
      if (p.category && p.category.toLowerCase().includes('saree')) {
        document.querySelector('.size-btn[data-size="Free Size"]')?.classList.add('active');
      } else {
        document.querySelector('.size-btn[data-size="L"]')?.classList.add('active');
      }

      if (quickWaBtn) quickWaBtn.onclick = () => {
        if (isOut) return;
        enquire(p.name, getOrderInfo());
      };
      
      if (submitBtn) {
        submitBtn.onclick = async () => {
          if (isOut) return;
          const name = document.getElementById('detail-name').value;
          const email = document.getElementById('detail-email').value;
          const phone = document.getElementById('detail-phone').value;
          const country = document.getElementById('detail-country').value;
          const notes = document.getElementById('detail-notes').value;
          
          if (!name || !email) {
            alert('Please provide your name and email address.');
            return;
          }

          const qty = document.getElementById('detail-qty')?.value || p.moq || 10;
          const data = {
            firstName: name,
            email: email,
            phone: phone,
            country: country,
            category: p.category,
            productName: p.name,
            quantity: qty,
            message: `Product: ${p.name}\n${getOrderInfo()}\n\nCustomization: ${notes}`,
            productImage: src
          };

          submitBtn.textContent = 'SENDING...';
          submitBtn.disabled = true;

          try {
            const res = await fetch(`${API_URL}/enquiries`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data)
            });
            const json = await res.json();
            if (json.success) {
              alert('Thank you! Your enquiry has been sent successfully.');
              closeProductDetail();
            } else {
              alert('Error: ' + json.message);
            }
          } catch (e) {
            alert('Failed to send enquiry. Please try WhatsApp.');
          } finally {
            submitBtn.textContent = 'SEND ENQUIRY NOW →';
            submitBtn.disabled = false;
          }
        };
      }
    }
  } catch (e) {
    console.error('Failed to load product details', e);
  }
}

function closeProductDetail() {
  const modal = document.getElementById('detail-modal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = 'auto';
}

// Load Functions
async function loadCategories() {
  try {
    const res = await fetch(`${API_URL}/categories`);
    const json = await res.json();
    if (json.success) {
      allCategories = json.data;
      const grid = document.getElementById('categories-grid');
      if (grid) {
        grid.innerHTML = allCategories.map((c, i) => {
          const img = c.image || `images/${c.slug}.png`;
          const src = img.startsWith('http') ? img : (img.startsWith('/uploads') ? `${window.location.origin}${img}` : img);
          return `
            <div class="category-card ${i === 0 ? 'featured' : ''}" onclick="window.location.href='products.html?category=${c.slug}'">
              <img src="${src}" alt="${c.name}" />
              <div class="category-info">
                <span class="category-name">${c.name}</span>
                <span class="category-count">${(c.subcategories || []).join(' · ')}</span>
              </div>
              <div class="category-arrow">→</div>
            </div>
          `;
        }).join('');
        initAnimations();
      }
    }
  } catch (e) {
    console.log('Error loading categories');
  }
}

async function loadProducts(limit = 20, containerId = 'products-grid') {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('category');
  
  let url = `${API_URL}/products?limit=${limit}`;
  if (category) {
    url += `&category=${category}`;
    const titleEl = document.querySelector('.page-header h1');
    if (titleEl) titleEl.innerHTML = `${category.charAt(0).toUpperCase() + category.slice(1)} <em>Collection</em>`;
  }

  try {
    const res = await fetch(url);
    const json = await res.json();
    if (json.success) {
      const grid = document.getElementById(containerId);
      if (grid) {
        if (json.data.length === 0) {
          grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No products found in this category.</p>';
          return;
        }
        grid.innerHTML = json.data.map(p => {
          const img = p.images && p.images[0] ? p.images[0] : 'images/saree.png';
          const src = img.startsWith('http') ? img : (img.startsWith('/uploads') ? `${window.location.origin}${img}` : img);
          const isOut = !p.isActive || p.stock <= 0;
          return `
            <div class="product-card fade-up ${isOut ? 'out-of-stock' : ''}" onclick="showProductDetail('${p._id}')">
              <div class="product-img">
                <img src="${src}" alt="${p.name}" />
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                ${isOut ? `<span class="product-badge" style="background:#d9534f; top:auto; bottom:10px;">Out of Stock</span>` : ''}
                <div class="product-actions">
                  <button class="product-action-btn primary">${isOut ? 'View Details' : 'Enquire'}</button>
                </div>
              </div>
              <p class="product-name">${p.name}</p>
              <div class="product-meta">
                <span class="product-price">₹${p.price}</span>
                <span class="product-moq">MOQ: ${p.moq || 10} pcs</span>
              </div>
            </div>
          `;
        }).join('');
        initAnimations();
      }
    }
  } catch (e) {
    console.error('Failed to load products', e);
  }
}

async function loadTestimonials() {
  try {
    const res = await fetch(`${API_URL}/testimonials`);
    const json = await res.json();
    if (json.success) {
      const grid = document.getElementById('testimonials-grid');
      if (grid) {
        grid.innerHTML = json.data.map(t => `
          <div class="testimonial-card fade-up">
            <p class="testimonial-text">${t.text || ''}</p>
            <div class="testimonial-author">
              <div class="author-avatar">${(t.name || 'AN').substring(0, 2).toUpperCase()}</div>
              <div>
                <div class="stars">${'★'.repeat(t.rating || 5)}${'☆'.repeat(5 - (t.rating || 5))}</div>
                <span class="author-name">${t.name}</span>
                <span class="author-country">${t.country || 'Global'}</span>
              </div>
            </div>
          </div>
        `).join('');
        initAnimations();
        initAutoSlider(); // Start auto-sliding
      }
    }
  } catch (e) {
    console.log('Error loading testimonials');
  }
}

async function submitForm() {
  const data = {
    firstName: document.getElementById('f-fname').value,
    lastName: document.getElementById('f-lname').value,
    email: document.getElementById('f-email').value,
    phone: document.getElementById('f-phone').value,
    country: document.getElementById('f-country').value,
    category: document.getElementById('f-cat').value,
    message: document.getElementById('f-msg').value
  };

  if (!data.firstName || !data.email || !data.message) {
    alert('Please fill in all required fields (Name, Email, Message)');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (json.success) {
      alert('Thank you for your enquiry! Our export team will contact you within 24 hours.');
      document.querySelectorAll('.contact-form-wrap input, .contact-form-wrap textarea').forEach(el => el.value = '');
    } else {
      alert('Error: ' + json.message);
    }
  } catch (e) {
    console.error(e);
    alert('Cannot connect to the server. Please ensure the backend is running.');
  }
}
