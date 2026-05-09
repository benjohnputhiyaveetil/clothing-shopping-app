/**
 * Suthali Export House - Shared Components
 * Centralizes Header, Footer, Modals and Common UI Logic
 */

const Components = {
  /**
   * Initialize all shared components
   */
  init() {
    const isAdmin = window.location.pathname.includes('admin.html');
    
    this.renderHeader();
    this.renderFooter();
    
    // Only render storefront components if not on admin page
    if (!isAdmin) {
      this.renderModals();
      this.renderWhatsAppFloat();
      this.renderMobileBottomNav();
    }
    
    this.setupEventListeners();
    this.highlightActiveLink();
  },

  /**
   * Render Mobile Bottom Navigation
   */
  renderMobileBottomNav() {
    if (document.querySelector('.mobile-bottom-nav')) return;
    const navHTML = `
      <div class="mobile-bottom-nav">
        <a href="index.html" class="bottom-nav-item" data-page="index">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span class="label">Home</span>
        </a>
        <a href="collections.html" class="bottom-nav-item" data-page="collections">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
          <span class="label">Catalog</span>
        </a>
        <a href="products.html" class="bottom-nav-item" data-page="products">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <span class="label">Shop</span>
        </a>
        <a href="contact.html" class="bottom-nav-item" data-page="contact">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <span class="label">Contact</span>
        </a>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', navHTML);
  },

  /**
   * Render Navigation Header
   */
  renderHeader() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (!headerPlaceholder) return;

    headerPlaceholder.innerHTML = `
      <header>
        <div class="header-inner">
          <nav class="nav-left">
            <a href="index.html" data-page="index">Home</a>
            <a href="collections.html" data-page="collections">Collections</a>
            <a href="products.html" data-page="products">Shop All</a>
          </nav>

          <a href="index.html" class="logo">
            <span class="logo-main">Suthali</span>
            <span class="logo-sub">Export House</span>
          </a>

          <div class="header-right">
            <nav class="nav-right">
              <a href="services.html" data-page="services">Services</a>
              <a href="about.html" data-page="about">About</a>
              <a href="contact.html" data-page="contact">Contact</a>
            </nav>
            <div class="header-actions">
              <!-- Mobile menu toggle removed as requested -->
            </div>
          </div>
        </div>
      </header>
    `;
  },

  /**
   * Render Global Footer
   */
  renderFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (!footerPlaceholder) return;

    footerPlaceholder.innerHTML = `
      <footer>
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <span class="logo-main">Suthali</span>
              <span class="logo-sub">Export House</span>
              <p>Premium Indian ethnic clothing wholesaler and exporter based in Surat, Gujarat. Serving buyers in 40+ countries since 2009.</p>
              <div class="social-links">
                <a href="#" class="social-link" title="Facebook">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                </a>
                <a href="#" class="social-link" title="Instagram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" class="social-link" title="LinkedIn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" class="social-link" title="YouTube">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Collections</h4>
              <ul>
                <li><a href="collections.html">Sarees</a></li>
                <li><a href="collections.html">Kurtis & Tops</a></li>
                <li><a href="collections.html">Lehengas</a></li>
                <li><a href="collections.html">Salwar Kameez</a></li>
                <li><a href="collections.html">Gowns</a></li>
                <li><a href="collections.html">Men's Wear</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Export Services</h4>
              <ul>
                <li><a href="services.html">Wholesale Orders</a></li>
                <li><a href="services.html">Private Label</a></li>
                <li><a href="services.html">Custom Embroidery</a></li>
                <li><a href="services.html">OEM / ODM</a></li>
                <li><a href="services.html">Drop Shipping</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="about.html">About Suthali</a></li>
                <li><a href="about.html">Quality Promise</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="admin.html">Admin Login</a></li>
                <li><a href="about.html">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>© 2026 Suthali Export House. All rights reserved.</p>
            <p>Designed for <a href="https://suthaliexport.com">suthaliexport.com</a> · Made in India 🇮🇳</p>
          </div>
        </div>
      </footer>
    `;
  },

  /**
   * Render Product Detail Modal
   */
  renderModals() {
    // Only render if not already present
    if (document.getElementById('detail-modal')) return;

    const modalHTML = `
      <div class="detail-modal" id="detail-modal">
        <div class="detail-content">
          <button class="detail-close" id="modal-close-btn">✕</button>
          <div class="detail-left" id="detail-img-container"></div>
          <div class="detail-right">
            <span class="detail-tag" id="detail-category">Category</span>
            <h2 class="detail-title" id="detail-title">Product Name</h2>
            <div class="detail-price" id="detail-price">₹0</div>
            <p class="detail-desc" id="detail-desc">Description</p>
            <div class="detail-info-grid">
              <div class="info-item"><label>Fabric</label><span id="detail-fabric">Silk</span></div>
              <div class="info-item"><label>MOQ</label><span id="detail-moq">10 Pieces</span></div>
              <div class="info-item"><label>Availability</label><span id="detail-stock">In Stock</span></div>
              <div class="info-item"><label>Export Contact</label><a href="mailto:rishanrihan04@gmail.com" id="detail-email-link" style="color: var(--gold); text-decoration: none;">rishanrihan04@gmail.com</a></div>
            </div>
            <div class="detail-sizes-wrap">
              <label>SELECT SIZE</label>
              <div class="size-selector" id="detail-size-list">
                <button class="size-btn" data-size="S">S</button>
                <button class="size-btn" data-size="M">M</button>
                <button class="size-btn active" data-size="L">L</button>
                <button class="size-btn" data-size="XL">XL</button>
                <button class="size-btn" data-size="XXL">XXL</button>
                <button class="size-btn" data-size="Free Size">Free Size</button>
              </div>
            </div>

            <div class="detail-qty-wrap">
              <label>ORDER QUANTITY</label>
              <div class="qty-selector">
                <button onclick="changeQty(-1)">−</button>
                <input type="number" id="detail-qty" value="10" min="1">
                <button onclick="changeQty(1)">+</button>
              </div>
            </div>

            <div class="detail-notes-wrap">
              <label>CUSTOMIZATION NOTES</label>
              <textarea id="detail-notes" placeholder="e.g. I need specific sizes (S, M, XL) or custom colors..."></textarea>
            </div>

            <div class="detail-form-section">
              <h3>Email Enquiry</h3>
              <div class="detail-form-fields">
                <input type="text" id="detail-name" placeholder="Your Name">
                <input type="email" id="detail-email" placeholder="Your Email">
                <input type="text" id="detail-phone" placeholder="WhatsApp / Phone">
                <input type="text" id="detail-country" placeholder="Your Country">
                <button class="btn-detail-submit" id="detail-submit-btn">SEND ENQUIRY VIA MAIL</button>
              </div>
            </div>

            <div class="detail-quick-actions">
              <button class="btn-quick-wa" id="quick-wa-btn">ENQUIRE VIA WHATSAPP →</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
  },

  /**
   * Render WhatsApp Float Button
   */
  renderWhatsAppFloat() {
    if (document.querySelector('.whatsapp-float')) return;
    const waHTML = `
      <a href="https://wa.me/918714633455" class="whatsapp-float">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.553 4.189 1.602 6.04L0 24l6.117-1.605a11.803 11.803 0 005.925 1.597h.005c6.632 0 12.028-5.397 12.031-12.034a11.785 11.785 0 00-3.535-8.508z"/></svg>
      </a>
    `;
    document.body.insertAdjacentHTML('beforeend', waHTML);
  },

  /**
   * Set up shared event listeners (mobile menu, modal close, etc.)
   */
  setupEventListeners() {
    // Mobile Menu
    const toggle = document.getElementById('mobile-menu-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        document.body.classList.toggle('menu-open');
      });
    }

    // Close menu on link click
    document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
      });
    });

    // Modal Close
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (typeof closeProductDetail === 'function') closeProductDetail();
      });
    }

    // Header scroll effect
    window.addEventListener('scroll', () => {
      const header = document.querySelector('header');
      if (header) {
        header.style.boxShadow = window.scrollY > 40 ? '0 2px 24px rgba(26,18,8,0.1)' : 'none';
      }
    });

    // Global click to close modal
    window.addEventListener('click', (event) => {
      const modal = document.getElementById('detail-modal');
      if (event.target === modal) {
        if (typeof closeProductDetail === 'function') closeProductDetail();
      }
    });
  },

  /**
   * Highlight the active page in the navigation
   */
  highlightActiveLink() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    
    // Header Links
    document.querySelectorAll('nav a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === page || (page === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Bottom Nav Links
    document.querySelectorAll('.bottom-nav-item').forEach(link => {
      const href = link.getAttribute('href');
      if (href === page || (page === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
};

// Auto-init when DOM is ready
document.addEventListener('DOMContentLoaded', () => Components.init());
