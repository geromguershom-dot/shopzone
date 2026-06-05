const products = require('../data/products');

// GET /api/products
const getAllProducts = (req, res) => {
  res.json(products);
};

// GET /api/products/stats
const getStats = (req, res) => {
  const total = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const avgPrice = (products.reduce((sum, p) => sum + p.price, 0) / total).toFixed(2);
  const categories = [...new Set(products.map(p => p.category))].length;
  res.json({ total, totalStock, avgPrice, categories });
};

// GET /api/products/:id
const getProductById = (req, res, next) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    const error = new Error('Product not found.');
    error.statusCode = 404;
    return next(error);
  }
  res.json(product);
};

// POST /api/products
const createProduct = (req, res) => {
  const { name, category, price, stock, description } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    category,
    price: parseFloat(price),
    stock: parseInt(stock),
    description,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

// PUT /api/products/:id
const updateProduct = (req, res, next) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    const error = new Error('Product not found.');
    error.statusCode = 404;
    return next(error);
  }
  products[index] = { ...products[index], ...req.body, id: products[index].id };
  res.json(products[index]);
};

// PATCH /api/products/:id
const patchProduct = (req, res, next) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    const error = new Error('Product not found.');
    error.statusCode = 404;
    return next(error);
  }
  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
};

// DELETE /api/products/:id
const deleteProduct = (req, res, next) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    const error = new Error('Product not found.');
    error.statusCode = 404;
    return next(error);
  }
  const deleted = products.splice(index, 1);
  res.json({ message: 'Product deleted.', product: deleted[0] });
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, patchProduct, deleteProduct, getStats };
