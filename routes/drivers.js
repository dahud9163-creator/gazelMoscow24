const express = require('express');
const router = express.Router();

// Получить список водителей (для админа)
router.get('/', (req, res) => {
  res.json({
    drivers: [
      {
        id: 1,
        name: 'Иван Иванов',
        phone: '+79991234567',
        rating: 4.8,
        vehicle: 'Газель',
        status: 'available'
      },
      {
        id: 2,
        name: 'Петр Петров',
        phone: '+79992345678',
        rating: 4.9,
        vehicle: 'Газель',
        status: 'busy'
      }
    ]
  });
});

// Получить статус водителя
router.get('/:id', (req, res) => {
  res.json({
    driver: {
      id: req.params.id,
      name: 'Иван Иванов',
      status: 'available',
      location: { lat: 55.7558, lng: 37.6173 }
    }
  });
});

// Обновить статус водителя
router.put('/:id', (req, res) => {
  const { status, location } = req.body;
  res.json({
    success: true,
    message: 'Статус обновлен',
    driver: {
      id: req.params.id,
      status,
      location
    }
  });
});

module.exports = router;
