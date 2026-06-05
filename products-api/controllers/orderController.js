const orders = require('../data/orders');
const products = require('../data/products');

// POST /api/orders
const placeOrder = (req, res, next) => {
  try {
    const { items } = req.body; // items: [{ productId, quantity }]

    if (!items || !Array.isArray(items) || items.length === 0) {
      const error = new Error('Order must contain at least one item.');
      error.statusCode = 400;
      return next(error);
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = products.find(p => p.id === parseInt(item.productId));
      if (!product) {
        const error = new Error(`Product with id ${item.productId} not found.`);
        error.statusCode = 404;
        return next(error);
      }
      if (product.stock < item.quantity) {
        const error = new Error(`Not enough stock for "${product.name}".`);
        error.statusCode = 400;
        return next(error);
      }
      product.stock -= item.quantity;
      total += product.price * item.quantity;
      orderItems.push({ productId: product.id, name: product.name, quantity: item.quantity, price: product.price });
    }

    const newOrder = {
      id: orders.length + 1,
      userId: req.user.id,
      items: orderItems,
      total: parseFloat(total.toFixed(2)),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    res.status(201).json(newOrder);
  } catch (err) {
    next(err);
  }
};

// GET /api/orders/my-orders
const getMyOrders = (req, res) => {
  const myOrders = orders.filter(o => o.userId === req.user.id);
  res.json(myOrders);
};

// GET /api/orders  (admin only)
const getAllOrders = (req, res) => {
  res.json(orders);
};

// PATCH /api/orders/:id/status  (admin only)
const updateOrderStatus = (req, res, next) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) {
    const error = new Error('Order not found.');
    error.statusCode = 404;
    return next(error);
  }
  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    const error = new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
    error.statusCode = 400;
    return next(error);
  }
  order.status = status;
  res.json(order);
};

module.exports = { placeOrder, getMyOrders, getAllOrders, updateOrderStatus };
