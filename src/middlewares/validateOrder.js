export const validateOrderRequest = (req, res, next) => {
  const { customerName, items, total } = req.body;

  if (!customerName || typeof customerName !== 'string') {
    return res.status(400).json({ message: 'customerName is required and must be a string' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'items is required and must be a non-empty array' });
  }

  if (!items.every((item) => item.productId && typeof item.productId === 'string' && Number.isFinite(item.quantity) && item.quantity > 0)) {
    return res.status(400).json({ message: 'items must contain productId and quantity for each item' });
  }

  if (typeof total !== 'number' || total <= 0) {
    return res.status(400).json({ message: 'total is required and must be a positive number' });
  }

  next();
};

export const validateStatusUpdate = (req, res, next) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'paid', 'cancelled', 'shipped'];

  if (!status || typeof status !== 'string') {
    return res.status(400).json({ message: 'status is required and must be a string' });
  }

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: `status must be one of ${validStatuses.join(', ')}` });
  }

  next();
};
