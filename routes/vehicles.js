const express = require('express');
const router = express.Router();

// Получить список доступных газелей
router.get('/', (req, res) => {
  res.json({
    vehicles: [
      {
        id: 1,
        number: 'О123АА77',
        type: 'Газель 3',
        capacity: 1500,
        volume: 12,
        status: 'available',
        price_per_km: 25
      },
      {
        id: 2,
        number: 'О124АА77',
        type: 'Газель 3',
        capacity: 1500,
        volume: 12,
        status: 'available',
        price_per_km: 25
      },
      {
        id: 3,
        number: 'О125АА77',
        type: 'Газель Бизнес',
        capacity: 2000,
        volume: 15,
        status: 'busy',
        price_per_km: 30
      }
    ]
  });
});

// Получить детали о газели
router.get('/:id', (req, res) => {
  res.json({
    vehicle: {
      id: req.params.id,
      number: 'О123АА77',
      type: 'Газель 3',
      capacity: 1500,
      volume: 12,
      status: 'available',
      driver: 'Иван Иванов',
      location: { lat: 55.7558, lng: 37.6173 }
    }
  });
});

module.exports = router;
