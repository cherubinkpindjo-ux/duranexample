/**
 * DURANIMPORT - Main Application JavaScript
 * E-commerce Platform for Refurbished iPhones
 */

// ========================================
// Global Configuration
// ========================================
const CONFIG = {
  currency: 'FCFA',
  currencySymbol: 'XOF',
  taxRate: 0.18,
  shippingCost: 5000,
  freeShippingThreshold: 150000,
  toastDuration: 3000,
  animationDuration: 300
};

// ========================================
// Product Data (Simulated)
// ========================================
const PRODUCTS = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    model: 'iPhone 15 Pro Max',
    capacity: '256GB',
    color: 'Titane noir',
    price: 850000,
    originalPrice: 1050000,
    condition: 'Excellent',
    batteryHealth: 95,
    stock: 12,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 15 Pro Max reconditionné en excellent état. Écran Super Retina XDR de 6,7 pouces, puce A17 Pro, système de caméra Pro avancé, et conception en titane.',
    features: ['Face ID', '5G', 'WiFi 6E', 'Bluetooth 5.3', 'NFC'],
    badge: 'new',
    rating: 4.9,
    reviews: 45
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    model: 'iPhone 15 Pro',
    capacity: '128GB',
    color: 'Titane bleu',
    price: 720000,
    originalPrice: 890000,
    condition: 'Excellent',
    batteryHealth: 92,
    stock: 18,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 15 Pro reconditionné en excellent état. Puce A17 Pro, caméra 48MP, et design en titane.',
    features: ['Face ID', '5G', 'WiFi 6E', 'Bluetooth 5.3'],
    badge: 'popular',
    rating: 4.8,
    reviews: 38
  },
  {
    id: 3,
    name: 'iPhone 14 Pro Max',
    model: 'iPhone 14 Pro Max',
    capacity: '256GB',
    color: 'Violet foncé',
    price: 650000,
    originalPrice: 800000,
    condition: 'Très bon',
    batteryHealth: 88,
    stock: 25,
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 14 Pro Max reconditionné. Dynamic Island, Always-On display, et caméra 48MP.',
    features: ['Face ID', '5G', 'WiFi 6', 'Bluetooth 5.3'],
    badge: 'sale',
    rating: 4.7,
    reviews: 62
  },
  {
    id: 4,
    name: 'iPhone 14 Pro',
    model: 'iPhone 14 Pro',
    capacity: '128GB',
    color: 'Or',
    price: 520000,
    originalPrice: 650000,
    condition: 'Très bon',
    batteryHealth: 90,
    stock: 20,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 14 Pro reconditionné avec Dynamic Island et écran Always-On.',
    features: ['Face ID', '5G', 'WiFi 6', 'Bluetooth 5.3'],
    badge: null,
    rating: 4.6,
    reviews: 41
  },
  {
    id: 5,
    name: 'iPhone 13 Pro',
    model: 'iPhone 13 Pro',
    capacity: '256GB',
    color: 'Gris sidéral',
    price: 420000,
    originalPrice: 550000,
    condition: 'Bon',
    batteryHealth: 85,
    stock: 30,
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 13 Pro reconditionné avec caméra Pro et puce A15 Bionic.',
    features: ['Face ID', '5G', 'WiFi 6', 'Bluetooth 5.0'],
    badge: 'sale',
    rating: 4.5,
    reviews: 89
  },
  {
    id: 6,
    name: 'iPhone 13',
    model: 'iPhone 13',
    capacity: '128GB',
    color: 'Bleu',
    price: 340000,
    originalPrice: 420000,
    condition: 'Bon',
    batteryHealth: 87,
    stock: 45,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 13 reconditionné avec puce A15 Bionic et double caméra.',
    features: ['Face ID', '5G', 'WiFi 6', 'Bluetooth 5.0'],
    badge: null,
    rating: 4.4,
    reviews: 124
  },
  {
    id: 7,
    name: 'iPhone 12 Pro',
    model: 'iPhone 12 Pro',
    capacity: '128GB',
    color: 'Argent',
    price: 290000,
    originalPrice: 380000,
    condition: 'Bon',
    batteryHealth: 82,
    stock: 22,
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 12 Pro reconditionné avec design plat et 5G.',
    features: ['Face ID', '5G', 'WiFi 6', 'Bluetooth 5.0'],
    badge: null,
    rating: 4.3,
    reviews: 67
  },
  {
    id: 8,
    name: 'iPhone 12',
    model: 'iPhone 12',
    capacity: '64GB',
    color: 'Vert',
    price: 230000,
    originalPrice: 300000,
    condition: 'Bon',
    batteryHealth: 86,
    stock: 35,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 12 reconditionné avec écran Super Retina XDR.',
    features: ['Face ID', '5G', 'WiFi 6', 'Bluetooth 5.0'],
    badge: 'sale',
    rating: 4.2,
    reviews: 92
  },
  {
    id: 9,
    name: 'iPhone 11 Pro',
    model: 'iPhone 11 Pro',
    capacity: '256GB',
    color: 'Vert nuit',
    price: 210000,
    originalPrice: 280000,
    condition: 'Très bon',
    batteryHealth: 89,
    stock: 15,
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 11 Pro reconditionné avec triple caméra et puce A13.',
    features: ['Face ID', '4G LTE', 'WiFi 6', 'Bluetooth 5.0'],
    badge: null,
    rating: 4.1,
    reviews: 54
  },
  {
    id: 10,
    name: 'iPhone 11',
    model: 'iPhone 11',
    capacity: '128GB',
    color: 'Rouge',
    price: 175000,
    originalPrice: 230000,
    condition: 'Bon',
    batteryHealth: 84,
    stock: 40,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone 11 reconditionné avec double caméra et grande autonomie.',
    features: ['Face ID', '4G LTE', 'WiFi 6', 'Bluetooth 5.0'],
    badge: 'popular',
    rating: 4.0,
    reviews: 156
  },
  {
    id: 11,
    name: 'iPhone XR',
    model: 'iPhone XR',
    capacity: '128GB',
    color: 'Jaune',
    price: 145000,
    originalPrice: 190000,
    condition: 'Bon',
    batteryHealth: 88,
    stock: 28,
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone XR reconditionné avec écran Liquid Retina HD.',
    features: ['Face ID', '4G LTE', 'WiFi 5', 'Bluetooth 5.0'],
    badge: null,
    rating: 3.9,
    reviews: 78
  },
  {
    id: 12,
    name: 'iPhone SE (2022)',
    model: 'iPhone SE (3e gén.)',
    capacity: '64GB',
    color: 'Minuit',
    price: 165000,
    originalPrice: 210000,
    condition: 'Excellent',
    batteryHealth: 92,
    stock: 50,
    image: 'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1294886/pexels-photo-1294886.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'iPhone SE 2022 reconditionné avec puce A15 Bionic et 5G.',
    features: ['Touch ID', '5G', 'WiFi 6', 'Bluetooth 5.0'],
    badge: 'new',
    rating: 4.2,
    reviews: 34
  }
];

// ========================================
// User Data (Simulated)
// ========================================
const USERS = {
  current: null,
  all: [
    {
      id: 1,
      email: 'client@duranimport.com',
      password: 'demo123',
      name: 'Amadou Diallo',
      phone: '+221 77 123 45 67',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
      address: {
        street: '123 Rue de la Liberté',
        city: 'Dakar',
        country: 'Sénégal'
      }
    }
  ]
};

// ========================================
// Order Data (Simulated)
// ========================================
const ORDERS = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    status: 'delivered',
    items: [
      { productId: 1, quantity: 1, price: 850000 },
      { productId: 3, quantity: 1, price: 650000 }
    ],
    total: 1500000,
    shippingAddress: '123 Rue de la Liberté, Dakar',
    paymentMethod: 'MTN Mobile Money'
  },
  {
    id: 'ORD-2024-002',
    date: '2024-02-20',
    status: 'shipped',
    items: [
      { productId: 5, quantity: 2, price: 420000 }
    ],
    total: 840000,
    shippingAddress: '456 Avenue Cheikh Anta Diop, Dakar',
    paymentMethod: 'Paiement à la livraison'
  },
  {
    id: 'ORD-2024-003',
    date: '2024-03-10',
    status: 'processing',
    items: [
      { productId: 2, quantity: 1, price: 340000 }
    ],
    total: 340000,
    shippingAddress: '789 Boulevard de la République, Thiès',
    paymentMethod: 'Moov Money'
  }
];

// ========================================
// Utility Functions
// ========================================
const Utils = {
  // Format price with currency
  formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: CONFIG.currencySymbol,
      minimumFractionDigits: 0
    }).format(price);
  },

  // Format date
  formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },

  // Generate unique ID
  generateId() {
    return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  },

  // Debounce function
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Scroll to element
  scrollTo(element, offset = 80) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  },

  // Get URL parameters
  getUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    for (const [key, value] of params) {
      result[key] = value;
    }
    return result;
  },

  // Set URL parameter
  setUrlParam(key, value) {
    const url = new URL(window.location.href);
    url.searchParams.set(key, value);
    window.history.pushState({}, '', url);
  },

  // Remove URL parameter
  removeUrlParam(key) {
    const url = new URL(window.location.href);
    url.searchParams.delete(key);
    window.history.pushState({}, '', url);
  }
};

// ========================================
// Cart Management
// ========================================
const Cart = {
  items: [],

  // Initialize cart from localStorage
  init() {
    const savedCart = localStorage.getItem('duranimport_cart');
    if (savedCart) {
      this.items = JSON.parse(savedCart);
    }
    this.updateBadge();
  },

  // Save cart to localStorage
  save() {
    localStorage.setItem('duranimport_cart', JSON.stringify(this.items));
    this.updateBadge();
  },

  // Add item to cart
  add(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return false;

    const existingItem = this.items.find(item => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        productId,
        quantity,
        price: product.price,
        name: product.name,
        image: product.image
      });
    }

    this.save();
    Toast.show('Produit ajouté au panier', 'success');
    return true;
  },

  // Remove item from cart
  remove(productId) {
    const index = this.items.findIndex(item => item.productId === productId);
    if (index > -1) {
      this.items.splice(index, 1);
      this.save();
      Toast.show('Produit retiré du panier', 'info');
      return true;
    }
    return false;
  },

  // Update item quantity
  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.productId === productId);
    if (item) {
      if (quantity <= 0) {
        this.remove(productId);
      } else {
        item.quantity = quantity;
        this.save();
      }
      return true;
    }
    return false;
  },

  // Get cart total
  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  // Get cart count
  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  // Update cart badge
  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  // Clear cart
  clear() {
    this.items = [];
    this.save();
  },

  // Check if item is in cart
  hasItem(productId) {
    return this.items.some(item => item.productId === productId);
  }
};

// ========================================
// Wishlist Management
// ========================================
const Wishlist = {
  items: [],

  // Initialize wishlist from localStorage
  init() {
    const savedWishlist = localStorage.getItem('duranimport_wishlist');
    if (savedWishlist) {
      this.items = JSON.parse(savedWishlist);
    }
    this.updateBadge();
  },

  // Save wishlist to localStorage
  save() {
    localStorage.setItem('duranimport_wishlist', JSON.stringify(this.items));
    this.updateBadge();
  },

  // Add item to wishlist
  add(productId) {
    if (!this.items.includes(productId)) {
      this.items.push(productId);
      this.save();
      Toast.show('Ajouté aux favoris', 'success');
      return true;
    }
    return false;
  },

  // Remove item from wishlist
  remove(productId) {
    const index = this.items.indexOf(productId);
    if (index > -1) {
      this.items.splice(index, 1);
      this.save();
      Toast.show('Retiré des favoris', 'info');
      return true;
    }
    return false;
  },

  // Toggle item in wishlist
  toggle(productId) {
    if (this.items.includes(productId)) {
      this.remove(productId);
    } else {
      this.add(productId);
    }
  },

  // Check if item is in wishlist
  has(productId) {
    return this.items.includes(productId);
  },

  // Update wishlist badge
  updateBadge() {
    const badges = document.querySelectorAll('.wishlist-badge');
    const count = this.items.length;
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

// ========================================
// Toast Notifications
// ========================================
const Toast = {
  container: null,

  init() {
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.setAttribute('aria-live', 'polite');
    document.body.appendChild(this.container);
  },

  show(message, type = 'info', duration = CONFIG.toastDuration) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');

    const iconMap = {
      success: '<svg class="toast-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
      error: '<svg class="toast-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
      info: '<svg class="toast-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
    };

    toast.innerHTML = `
      ${iconMap[type]}
      <span>${message}</span>
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
};

// ========================================
// Modal Management
// ========================================
const Modal = {
  backdrop: null,
  content: null,

  init() {
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'modal-backdrop';
    this.backdrop.addEventListener('click', () => this.close());

    this.content = document.createElement('div');
    this.content.className = 'modal-content';

    this.backdrop.appendChild(this.content);
    document.body.appendChild(this.backdrop);
  },

  open(content) {
    this.content.innerHTML = content;
    this.backdrop.classList.add('active');
    this.content.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.backdrop.classList.remove('active');
    this.content.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// ========================================
// Loader Management
// ========================================
const Loader = {
  wrapper: null,

  init() {
    this.wrapper = document.querySelector('.loader-wrapper');
    if (this.wrapper) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          this.hide();
        }, 500);
      });
    }
  },

  show() {
    if (this.wrapper) {
      this.wrapper.classList.remove('hidden');
    }
  },

  hide() {
    if (this.wrapper) {
      this.wrapper.classList.add('hidden');
    }
  }
};

// ========================================
// Search Functionality
// ========================================
const Search = {
  init() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
      searchInput.addEventListener('input', Utils.debounce((e) => {
        this.perform(e.target.value);
      }, 300));
    }
  },

  perform(query) {
    if (query.length < 2) return;

    const results = PRODUCTS.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.model.toLowerCase().includes(query.toLowerCase())
    );

    console.log('Search results:', results);
    // Implement search results display
  }
};

// ========================================
// Filters
// ========================================
const Filters = {
  active: {
    priceMin: 0,
    priceMax: 1000000,
    capacities: [],
    conditions: [],
    models: []
  },

  init() {
    this.bindEvents();
    this.loadFromUrl();
  },

  bindEvents() {
    // Capacity filters
    const capacityFilters = document.querySelectorAll('[data-filter="capacity"]');
    capacityFilters.forEach(filter => {
      filter.addEventListener('click', (e) => {
        const value = e.target.dataset.value;
        this.toggleFilter('capacities', value, e.target);
      });
    });

    // Condition filters
    const conditionFilters = document.querySelectorAll('[data-filter="condition"]');
    conditionFilters.forEach(filter => {
      filter.addEventListener('click', (e) => {
        const value = e.target.dataset.value;
        this.toggleFilter('conditions', value, e.target);
      });
    });

    // Price range
    const priceMin = document.querySelector('#priceMin');
    const priceMax = document.querySelector('#priceMax');
    if (priceMin && priceMax) {
      priceMin.addEventListener('change', () => this.updatePriceRange());
      priceMax.addEventListener('change', () => this.updatePriceRange());
    }
  },

  toggleFilter(type, value, element) {
    const index = this.active[type].indexOf(value);
    if (index > -1) {
      this.active[type].splice(index, 1);
      element.classList.remove('active');
    } else {
      this.active[type].push(value);
      element.classList.add('active');
    }
    this.apply();
  },

  updatePriceRange() {
    const minInput = document.querySelector('#priceMin');
    const maxInput = document.querySelector('#priceMax');
    if (minInput && maxInput) {
      this.active.priceMin = parseInt(minInput.value) || 0;
      this.active.priceMax = parseInt(maxInput.value) || 1000000;
      this.apply();
    }
  },

  apply() {
    let filtered = [...PRODUCTS];

    // Filter by price
    filtered = filtered.filter(p =>
      p.price >= this.active.priceMin && p.price <= this.active.priceMax
    );

    // Filter by capacity
    if (this.active.capacities.length > 0) {
      filtered = filtered.filter(p =>
        this.active.capacities.includes(p.capacity)
      );
    }

    // Filter by condition
    if (this.active.conditions.length > 0) {
      filtered = filtered.filter(p =>
        this.active.conditions.includes(p.condition)
      );
    }

    // Filter by model
    if (this.active.models.length > 0) {
      filtered = filtered.filter(p =>
        this.active.models.some(m => p.model.includes(m))
      );
    }

    this.render(filtered);
  },

  render(products) {
    const container = document.querySelector('#products-grid');
    if (!container) return;

    container.innerHTML = products.map(product => ProductCard.render(product)).join('');
    ProductCard.bindEvents();
  },

  loadFromUrl() {
    const params = Utils.getUrlParams();
    if (params.capacity) {
      this.active.capacities = params.capacity.split(',');
    }
    if (params.condition) {
      this.active.conditions = params.condition.split(',');
    }
    this.apply();
  },

  reset() {
    this.active = {
      priceMin: 0,
      priceMax: 1000000,
      capacities: [],
      conditions: [],
      models: []
    };
    this.apply();
  }
};

// ========================================
// Product Card Component
// ========================================
const ProductCard = {
  render(product) {
    return `
      <div class="product-card hover-lift" data-product-id="${product.id}">
        <div class="product-image-wrapper">
          <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
          ${product.badge ? `<span class="product-badge badge-${product.badge}">${this.getBadgeText(product.badge)}</span>` : ''}
        </div>
        <div class="product-info">
          <h5 class="product-title">${product.name}</h5>
          <p class="product-specs">${product.capacity} • ${product.condition} • ${product.batteryHealth}% batterie</p>
          <div class="product-price">
            <span class="price-current">${Utils.formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="price-original">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <div class="d-flex gap-2">
            <button class="btn btn-primary btn-sm flex-grow-1 add-to-cart-btn" data-product-id="${product.id}">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              Ajouter
            </button>
            <button class="btn btn-outline btn-sm wishlist-btn ${Wishlist.has(product.id) ? 'active' : ''}" data-product-id="${product.id}">
              <svg width="16" height="16" fill="${Wishlist.has(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  },

  getBadgeText(badge) {
    const texts = {
      new: 'Nouveau',
      sale: 'Promo',
      popular: 'Populaire'
    };
    return texts[badge] || '';
  },

  bindEvents() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const productId = parseInt(e.currentTarget.dataset.productId);
        Cart.add(productId);
      });
    });

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const productId = parseInt(e.currentTarget.dataset.productId);
        Wishlist.toggle(productId);
        e.currentTarget.classList.toggle('active');
        const svg = e.currentTarget.querySelector('svg');
        svg.setAttribute('fill', Wishlist.has(productId) ? 'currentColor' : 'none');
      });
    });

    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
          const productId = card.dataset.productId;
          window.location.href = `product.html?id=${productId}`;
        }
      });
    });
  }
};

// ========================================
// Authentication
// ========================================
const Auth = {
  init() {
    this.checkSession();
  },

  checkSession() {
    const user = localStorage.getItem('duranimport_user');
    if (user) {
      USERS.current = JSON.parse(user);
      this.updateUI();
    }
  },

  login(email, password) {
    const user = USERS.all.find(u => u.email === email && u.password === password);
    if (user) {
      USERS.current = user;
      localStorage.setItem('duranimport_user', JSON.stringify(user));
      this.updateUI();
      Toast.show('Connexion réussie!', 'success');
      return true;
    }
    Toast.show('Email ou mot de passe incorrect', 'error');
    return false;
  },

  logout() {
    USERS.current = null;
    localStorage.removeItem('duranimport_user');
    Toast.show('Déconnexion réussie', 'info');
    window.location.href = 'index.html';
  },

  register(userData) {
    const newUser = {
      id: USERS.all.length + 1,
      ...userData
    };
    USERS.all.push(newUser);
    USERS.current = newUser;
    localStorage.setItem('duranimport_user', JSON.stringify(newUser));
    Toast.show('Compte créé avec succès!', 'success');
    return true;
  },

  updateUI() {
    const userMenu = document.querySelector('.user-menu');
    if (userMenu && USERS.current) {
      userMenu.innerHTML = `
        <a href="dashboard.html" class="nav-link">
          <img src="${USERS.current.avatar}" alt="${USERS.current.name}" class="rounded-circle" width="32" height="32">
        </a>
      `;
    }
  }
};

// ========================================
// Scroll Effects
// ========================================
const ScrollEffects = {
  init() {
    window.addEventListener('scroll', Utils.throttle(() => {
      this.handleNavbarScroll();
      this.handleScrollReveal();
    }, 100));
  },

  handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  },

  handleScrollReveal() {
    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight - 100;
      if (isVisible) {
        el.classList.add('visible');
      }
    });
  }
};

// ========================================
// Form Validation
// ========================================
const FormValidator = {
  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  validatePhone(phone) {
    const re = /^(\+221|221)?[78][0-9]{8}$/;
    return re.test(phone.replace(/\s/g, ''));
  },

  validateRequired(value) {
    return value.trim().length > 0;
  },

  showError(input, message) {
    const formGroup = input.closest('.form-group');
    if (formGroup) {
      formGroup.classList.add('error');
      let errorEl = formGroup.querySelector('.error-message');
      if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'error-message text-danger mt-1';
        formGroup.appendChild(errorEl);
      }
      errorEl.textContent = message;
    }
  },

  clearError(input) {
    const formGroup = input.closest('.form-group');
    if (formGroup) {
      formGroup.classList.remove('error');
      const errorEl = formGroup.querySelector('.error-message');
      if (errorEl) {
        errorEl.remove();
      }
    }
  }
};

// ========================================
// Initialize Application
// ========================================
const App = {
  init() {
    // Initialize all modules
    Loader.init();
    Toast.init();
    Modal.init();
    Cart.init();
    Wishlist.init();
    Auth.init();
    Search.init();
    Filters.init();
    ScrollEffects.init();

    // Bind global events
    this.bindEvents();

    console.log('DURANIMPORT E-commerce App initialized');
  },

  bindEvents() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.navbar-toggler');
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        document.body.classList.toggle('menu-open');
      });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href !== '#') {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            Utils.scrollTo(target);
          }
        }
      });
    });

    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        Auth.logout();
      });
    }
  }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

// Export for use in other files
window.DURANIMPORT = {
  Utils,
  Cart,
  Wishlist,
  Toast,
  Modal,
  Auth,
  CONFIG,
  PRODUCTS,
  ORDERS,
  USERS
};
