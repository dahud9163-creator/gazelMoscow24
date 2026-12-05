const express = require('express');
const router = express.Router();

// Хранилище заказов в памяти
let orders = [];

// Получить все заказы
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: orders.length,
    orders: orders
  });
});

// Создать новый заказ
router.post('/', (req, res) => {
  const { from, to, weight, volume, description, phone, name } = req.body;

  // Валидация
  if (!from || !to || !phone || !name) {
    return res.status(400).json({ 
      success: false,
      error: 'Заполните все обязательные поля' 
    });
  }

  // Генерируем ID заказа
  const orderId = Math.random().toString(36).substr(2, 9).toUpperCase();

  // Расчет стоимости
  const basePrice = 500;
  const weightPrice = (weight || 0) * 10;
  const totalPrice = basePrice + weightPrice;

  // Создаем заказ
  const newOrder = {
    orderId,
    name,
    phone,
    from,
    to,
    weight: weight || 0,
    volume: volume || 0,
    description: description || '',
    totalPrice,
    status: 'created',
    createdAt: new Date().toLocaleString('ru-RU')
  };

  // Сохраняем заказ
  orders.push(newOrder);

  // 🔥 ВЫВОДИМ В КОНСОЛЬ (CMD)
  console.log('\n' + '='.repeat(60));
  console.log('🚚 НОВЫЙ ЗАКАЗ! 🚚');
  console.log('='.repeat(60));
  console.log(`📋 ID: ${orderId}`);
  console.log(`👤 Клиент: ${name}`);
  console.log(`📱 Телефон: ${phone}`);
  console.log(`📍 Откуда: ${from}`);
  console.log(`📍 Куда: ${to}`);
  console.log(`⚖️ Вес: ${weight || 0} кг`);
  console.log(`📦 Объем: ${volume || 0} м³`);
  console.log(`📝 Описание: ${description || 'Не указано'}`);
  console.log(`💰 Стоимость: ${totalPrice} ₽`);
  console.log(`🕐 Время: ${newOrder.createdAt}`);
  console.log('='.repeat(60) + '\n');

  res.status(201).json({
    success: true,
    message: 'Заказ создан! Вы получите уведомление',
    order: newOrder
  });
});

// Получить заказ по ID
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.orderId === req.params.id.toUpperCase());
  
  if (!order) {
    return res.status(404).json({ 
      success: false,
      error: 'Заказ не найден' 
    });
  }

  res.json({
    success: true,
    order
  });
});

// Обновить статус заказа
router.put('/:id', (req, res) => {
  const { status } = req.body;
  const order = orders.find(o => o.orderId === req.params.id.toUpperCase());
  
  if (!order) {
    return res.status(404).json({ 
      success: false,
      error: 'Заказ не найден' 
    });
  }

  order.status = status;

  console.log(`📝 Заказ ${req.params.id} → Статус изменен на: ${status}`);

  res.json({
    success: true,
    message: 'Статус обновлен',
    order
  });
});

module.exports = router;
