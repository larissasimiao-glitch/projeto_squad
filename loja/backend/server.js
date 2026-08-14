const express = require('express');
const path = require('path');
const cors = require('cors');
const { initDatabase, run, get, all } = require('./db');
const { ensureSeedData } = require('./seed');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, '../frontend')));

function getSortClause(sort) {
  const orderMap = {
    featured: 'featured DESC, rating DESC, createdAt DESC',
    newest: 'createdAt DESC',
    price_asc: 'price ASC',
    price_desc: 'price DESC',
    rating: 'rating DESC, reviews DESC',
  };

  return orderMap[sort] || orderMap.featured;
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'CompraFácil API online' });
});

app.get('/api/categories', async (req, res) => {
  try {
    const rows = await all('SELECT DISTINCT category FROM products ORDER BY category ASC');
    res.json(rows.map((row) => row.category));
  } catch (error) {
    res.status(500).json({ message: 'Erro ao carregar categorias', error: error.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const category = (req.query.category || 'all').trim();
    const sort = req.query.sort || 'featured';
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 24);
    const offset = (page - 1) * limit;

    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(name LIKE ? OR description LIKE ? OR category LIKE ? OR brand LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }

    if (category && category !== 'all') {
      conditions.push('category = ?');
      params.push(category);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const countRow = await get(`SELECT COUNT(*) as total FROM products ${whereClause}`, params);
    const total = Number(countRow.total || 0);

    const products = await all(
      `SELECT * FROM products ${whereClause} ORDER BY ${getSortClause(sort)} LIMIT ? OFFSET ?`,
      [...params, limit, offset]
    );

    const mapped = products.map((product) => ({
      ...product,
      images: JSON.parse(product.images || '[]'),
    }));

    res.json({
      products: mapped,
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar produtos', error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await get('SELECT * FROM products WHERE id = ? OR slug = ?', [req.params.id, req.params.id]);
    if (!product) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }

    return res.json({
      ...product,
      images: JSON.parse(product.images || '[]'),
    });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao carregar produto', error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    const user = await get('SELECT id, name, email, role FROM users WHERE email = ? AND password = ?', [email, password]);
    if (!user) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao fazer login', error: error.message });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await all('SELECT * FROM orders ORDER BY createdAt DESC LIMIT 20');
    res.json(orders.map((order) => ({ ...order, items: JSON.parse(order.items || '[]') })));
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar pedidos', error: error.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { userId = 1, items = [], total = 0 } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Carrinho vazio.' });
    }

    const orderResult = await run(
      'INSERT INTO orders (userId, total, status, items) VALUES (?, ?, ?, ?)',
      [userId, Number(total), 'pending', JSON.stringify(items)]
    );

    const order = await get('SELECT * FROM orders WHERE id = ?', [orderResult.id]);
    return res.status(201).json({ ...order, items: JSON.parse(order.items || '[]') });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao criar pedido', error: error.message });
  }
});

app.get('/api/admin/stats', async (req, res) => {
  try {
    const productCount = await get('SELECT COUNT(*) as total FROM products');
    const orderCount = await get('SELECT COUNT(*) as total FROM orders');
    const userCount = await get('SELECT COUNT(*) as total FROM users');
    const revenueRow = await get('SELECT COALESCE(SUM(total), 0) as total FROM orders');

    res.json({
      products: Number(productCount.total || 0),
      orders: Number(orderCount.total || 0),
      users: Number(userCount.total || 0),
      revenue: Number(revenueRow.total || 0),
    });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao carregar estatísticas', error: error.message });
  }
});

app.get('/api/admin/products', async (req, res) => {
  try {
    const products = await all('SELECT * FROM products ORDER BY id DESC LIMIT 50');
    res.json(products.map((product) => ({ ...product, images: JSON.parse(product.images || '[]') })));
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar produtos do admin', error: error.message });
  }
});

app.post('/api/admin/products', async (req, res) => {
  try {
    const { name, description, price, category, subcategory, brand, stock, images } = req.body;

    if (!name || !category || !price) {
      return res.status(400).json({ message: 'Nome, categoria e preço são obrigatórios.' });
    }

    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const result = await run(
      `INSERT INTO products (name, slug, description, price, oldPrice, category, subcategory, brand, rating, reviews, stock, featured, images)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        slug,
        description || 'Produto novo cadastrado pela administração.',
        Number(price),
        Number(price) * 1.15,
        category,
        subcategory || category,
        brand || 'Marca',
        4.8,
        24,
        Number(stock || 20),
        1,
        JSON.stringify(images || [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        ]),
      ]
    );

    const product = await get('SELECT * FROM products WHERE id = ?', [result.id]);
    return res.status(201).json({ ...product, images: JSON.parse(product.images || '[]') });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao cadastrar produto', error: error.message });
  }
});

app.delete('/api/admin/products/:id', async (req, res) => {
  try {
    const row = await get('SELECT id FROM products WHERE id = ?', [req.params.id]);
    if (!row) {
      return res.status(404).json({ message: 'Produto não encontrado.' });
    }

    await run('DELETE FROM products WHERE id = ?', [req.params.id]);
    return res.json({ ok: true, deletedId: Number(req.params.id) });
  } catch (error) {
    return res.status(500).json({ message: 'Erro ao remover produto', error: error.message });
  }
});

app.get('*', (req, res) => {
  const filePath = path.join(__dirname, '../frontend', req.path === '/' ? 'index.html' : req.path);
  res.sendFile(filePath, (error) => {
    if (error) {
      res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
    }
  });
});

async function startServer() {
  await initDatabase();
  await ensureSeedData();

  app.listen(PORT, () => {
    console.log(`CompraFácil rodando em http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Erro ao iniciar servidor:', error);
  process.exit(1);
});
