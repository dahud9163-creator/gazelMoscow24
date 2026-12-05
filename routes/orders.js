const express = require('express');
const router = express.Router();

// Получить все заказы
router.get('/', (req, res) => {
  res.json({
    message: 'Список заказов',
    orders: []
  });
});

// Создать новый заказ
router.post('/', (req, res) => {
  const { from, to, weight, volume, description, phone, name } = req.body;

  // Валидация
  if (!from || !to || !phone || !name) {
    return res.status(400).json({ error: 'Заполните все обязательные поля' });
  }

  // Расчет стоимости (условный)
  const basePrice = 500;
  const weightPrice = (weight || 0) * 10;
  const totalPrice = basePrice + weightPrice;

  res.json({
    success: true,
    orderId: Math.random().toString(36).substr(2, 9),
    from,
    to,
    weight,
    volume,
    description,
    totalPrice,
    status: 'created',
    createdAt: new Date()
  });
});

// Получить заказ по ID
router.get('/:id', (req, res) => {
  res.json({
    message: `Заказ ${req.params.id}`,
    order: {
      id: req.params.id,
      status: 'in_progress'
    }
  });
});

// Обновить статус заказа
router.put('/:id', (req, res) => {
  const { status } = req.body;
  res.json({
    success: true,
    message: `Заказ ${req.params.id} обновлен`,
    newStatus: status
  });
});

module.exports = router;
