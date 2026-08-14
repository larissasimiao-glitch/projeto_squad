const { initDatabase, get, run } = require('./db');

const categories = [
  'Eletrônicos',
  'Casa',
  'Moda',
  'Esportes',
  'Automotivo',
  'Beleza',
  'Games',
  'Infantil',
  'Ferramentas',
  'Acessórios',
];

const brands = ['Xiaomi', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Philips', 'Dell', 'Lenovo', 'Motorola', 'Asus'];
const adjectives = ['Premium', 'Pro', 'Max', 'Ultra', 'Go', 'Essentials', 'Smart', 'Eco', 'Plus', 'Elite'];
const nouns = ['Notebook', 'Fone', 'Cafeteira', 'Bicicleta', 'Tênis', 'Escova', 'Monitor', 'Livro', 'Cabos', 'Smartwatch'];

function makeSlug(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildProduct(index) {
  const category = categories[index % categories.length];
  const brand = brands[index % brands.length];
  const adjective = adjectives[index % adjectives.length];
  const noun = nouns[index % nouns.length];
  const name = `${adjective} ${noun} ${index + 1}`;
  const basePrice = randomInt(39, 2499);
  const oldPrice = basePrice + randomInt(20, 700);
  const rating = Number((Math.random() * 1.5 + 4).toFixed(1));
  const reviews = randomInt(30, 6400);
  const stock = randomInt(5, 240);
  const images = JSON.stringify([
    `https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80`,
    `https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80`,
    `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80`,
  ]);

  return {
    name,
    slug: `${makeSlug(name)}-${index + 1}`,
    description: `Produto ${name} com acabamento premium, garantia de qualidade e entrega rápida em todo o Brasil. Ideal para uso diário com excelente custo-benefício.` ,
    price: Number(basePrice.toFixed(2)),
    oldPrice: Number(oldPrice.toFixed(2)),
    category,
    subcategory: `${category} Essentials`,
    brand,
    rating,
    reviews,
    stock,
    featured: index % 7 === 0 ? 1 : 0,
    images,
  };
}

async function ensureSeedData() {
  await initDatabase();

  const existingProducts = await get('SELECT COUNT(*) as count FROM products');
  if (existingProducts && existingProducts.count > 0) {
    return;
  }

  const adminExists = await get('SELECT id FROM users WHERE email = ?', ['admin@comprafacil.com']);
  if (!adminExists) {
    await run(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Administrador', 'admin@comprafacil.com', 'admin123', 'admin']
    );
  }

  const customerExists = await get('SELECT id FROM users WHERE email = ?', ['cliente@comprafacil.com']);
  if (!customerExists) {
    await run(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      ['Cliente Teste', 'cliente@comprafacil.com', '123456', 'customer']
    );
  }

  const insertSql = `
    INSERT INTO products (
      name, slug, description, price, oldPrice, category, subcategory, brand, rating, reviews, stock, featured, images
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  for (let i = 0; i < 1000; i += 1) {
    const product = buildProduct(i);
    await run(insertSql, [
      product.name,
      product.slug,
      product.description,
      product.price,
      product.oldPrice,
      product.category,
      product.subcategory,
      product.brand,
      product.rating,
      product.reviews,
      product.stock,
      product.featured,
      product.images,
    ]);
  }

  console.log('Banco inicializado com 1000 produtos e usuários de exemplo.');
}

if (require.main === module) {
  ensureSeedData()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error('Erro ao popular o banco:', error);
      process.exit(1);
    });
}

module.exports = { ensureSeedData, buildProduct, categories };
