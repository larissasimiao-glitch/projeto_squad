const state = {
  products: [],
  page: 1,
  totalPages: 1,
  category: 'all',
  sort: 'featured',
  search: '',
  cart: JSON.parse(localStorage.getItem('comprafacil-cart') || '[]'),
};

const currency = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function updateCartCount() {
  const countEl = document.getElementById('cartCount');
  if (!countEl) return;
  countEl.textContent = state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1, image: product.images?.[0] || '' });
  }

  localStorage.setItem('comprafacil-cart', JSON.stringify(state.cart));
  updateCartCount();
  showToast(`${product.name} adicionado ao carrinho.`);
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  if (!state.products.length) {
    grid.innerHTML = '<div class="product-card"><div class="product-body"><p>Nenhum produto encontrado.</p></div></div>';
    return;
  }

  grid.innerHTML = state.products.map((product) => `
    <article class="product-card">
      <img src="${product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'}" alt="${product.name}" />
      <div class="product-body">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-meta"><span>${product.brand}</span><span>⭐ ${product.rating}</span></div>
        <div class="product-price"><strong>${currency(product.price)}</strong><span>${currency(product.oldPrice || product.price)}</span></div>
        <div class="product-actions">
          <button class="ghost" onclick="addToCart(${product.id})">Add</button>
          <button class="primary" onclick="viewProduct(${product.id})">Ver</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderPagination() {
  const el = document.getElementById('pagination');
  if (!el) return;
  const pages = Array.from({ length: state.totalPages }, (_, idx) => idx + 1);
  el.innerHTML = pages.map((page) => `
    <button class="${page === state.page ? 'active' : ''}" data-page="${page}">${page}</button>
  `).join('');

  el.querySelectorAll('button[data-page]').forEach((button) => {
    button.addEventListener('click', () => {
      state.page = Number(button.dataset.page);
      loadProducts();
    });
  });
}

async function loadCategories() {
  try {
    const response = await fetch('/api/categories');
    const categories = await response.json();
    const select = document.getElementById('categoryFilter');
    if (!select) return;
    select.innerHTML = ['<option value="all">Todas</option>']
      .concat(categories.map((category) => `<option value="${category}">${category}</option>`))
      .join('');
    select.value = state.category;
  } catch (error) {
    console.error('Erro ao carregar categorias', error);
  }
}

async function loadProducts() {
  try {
    const params = new URLSearchParams({
      search: state.search,
      category: state.category,
      sort: state.sort,
      page: state.page,
      limit: 24,
    });

    const response = await fetch(`/api/products?${params.toString()}`);
    const data = await response.json();
    state.products = data.products || [];
    state.totalPages = data.totalPages || 1;
    document.getElementById('resultsCount').textContent = data.total || 0;
    renderProducts();
    renderPagination();
  } catch (error) {
    console.error('Erro ao carregar produtos', error);
  }
}

function bindHomeControls() {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const categorySelect = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  const loginBtn = document.getElementById('loginBtn');
  const cartBtn = document.getElementById('cartBtn');

  if (searchInput) {
    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        state.search = searchInput.value.trim();
        state.page = 1;
        loadProducts();
      }
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      state.search = searchInput.value.trim();
      state.page = 1;
      loadProducts();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', (event) => {
      state.category = event.target.value;
      state.page = 1;
      loadProducts();
    });
  }

  if (sortFilter) {
    sortFilter.addEventListener('change', (event) => {
      state.sort = event.target.value;
      state.page = 1;
      loadProducts();
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener('click', () => window.location.href = '/login.html');
  }

  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      const total = state.cart.reduce((sum, item) => sum + item.quantity, 0);
      showToast(`Carrinho: ${total} itens`);
    });
  }
}

function viewProduct(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) return;
  alert(`${product.name}\n\n${currency(product.price)}\n\n${product.description || 'Produto em destaque.'}`);
}

async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Erro ao entrar');
    }

    localStorage.setItem('comprafacil-user', JSON.stringify(data.user));
    const redirect = data.user.role === 'admin' ? '/admin.html' : '/';
    window.location.href = redirect;
  } catch (error) {
    showToast(error.message);
  }
}

async function loadAdminStats() {
  const stats = await fetch('/api/admin/stats').then((res) => res.json());
  document.getElementById('statProducts').textContent = stats.products;
  document.getElementById('statOrders').textContent = stats.orders;
  document.getElementById('statUsers').textContent = stats.users;
  document.getElementById('statRevenue').textContent = currency(stats.revenue);
}

async function loadAdminProducts() {
  const products = await fetch('/api/admin/products').then((res) => res.json());
  const list = document.getElementById('adminProductList');
  if (!list) return;
  list.innerHTML = products.map((product) => `
    <div class="admin-item">
      <div>
        <strong>${product.name}</strong><br />
        <small>${product.category} • ${currency(product.price)}</small>
      </div>
      <button data-delete-id="${product.id}">Remover</button>
    </div>
  `).join('');

  list.querySelectorAll('[data-delete-id]').forEach((button) => {
    button.addEventListener('click', async () => {
      const id = button.dataset.deleteId;
      await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
      loadAdminProducts();
      loadAdminStats();
    });
  });
}

async function handleAdminProduct(event) {
  event.preventDefault();
  const form = event.target;
  const payload = {
    name: form.elements.name.value,
    category: form.elements.category.value,
    brand: form.elements.brand.value,
    price: Number(form.elements.price.value),
    stock: Number(form.elements.stock.value),
    subcategory: form.elements.subcategory.value,
    description: form.elements.description.value,
  };

  const response = await fetch('/api/admin/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (response.ok) {
    form.reset();
    loadAdminProducts();
    loadAdminStats();
    showToast('Produto cadastrado com sucesso.');
  }
}

function init() {
  updateCartCount();
  bindHomeControls();
  loadCategories();
  loadProducts();

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  const adminForm = document.getElementById('adminProductForm');
  if (adminForm) {
    adminForm.addEventListener('submit', handleAdminProduct);
    loadAdminStats();
    loadAdminProducts();
  }
}

window.addEventListener('DOMContentLoaded', init);
