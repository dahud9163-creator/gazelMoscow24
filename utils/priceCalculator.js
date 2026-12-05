// Утилита для расчета стоимости доставки

const calculateDeliveryPrice = (data) => {
  const {
    weight = 0,
    volume = 0,
    distance = 10, // км по умолчанию
    vehicleType = 'standard', // standard, business, express
    timeOfDay = 'day' // day, night
  } = data;

  // Базовые цены по типам газелей
  const basePrices = {
    standard: 500,    // Газель 3
    business: 700,    // Газель Бизнес
    express: 1000     // Экспресс доставка
  };

  // Цена за км
  const pricePerKm = {
    standard: 25,
    business: 30,
    express: 40
  };

  // Цена за кг
  const pricePerKg = {
    standard: 10,
    business: 12,
    express: 15
  };

  // Цена за м³
  const pricePerM3 = {
    standard: 500,
    business: 600,
    express: 800
  };

  // Расчет
  const basePrice = basePrices[vehicleType] || basePrices.standard;
  const kmPrice = (pricePerKm[vehicleType] || 25) * distance;
  const weightPrice = (pricePerKg[vehicleType] || 10) * weight;
  const volumePrice = volume > 0 ? (pricePerM3[vehicleType] || 500) * volume : 0;

  let totalPrice = basePrice + kmPrice + weightPrice + volumePrice;

  // Ночной коэффициент (+30%)
  if (timeOfDay === 'night') {
    totalPrice *= 1.3;
  }

  // Округляем до 50 рублей
  totalPrice = Math.ceil(totalPrice / 50) * 50;

  return {
    basePrice,
    kmPrice,
    weightPrice,
    volumePrice,
    totalPrice,
    breakdown: {
      base: basePrice,
      byDistance: kmPrice,
      byWeight: weightPrice,
      byVolume: volumePrice
    }
  };
};

// Расчет времени доставки
const calculateDeliveryTime = (data) => {
  const {
    distance = 10,
    priority = 'standard' // standard, express
  } = data;

  let hours = 1 + Math.ceil(distance / 20); // 1 час + 20км/час

  if (priority === 'express') {
    hours = Math.ceil(hours / 2);
  }

  const deliveryDate = new Date();
  deliveryDate.setHours(deliveryDate.getHours() + hours);

  return {
    hours,
    estimatedTime: deliveryDate.toLocaleString('ru-RU'),
    priority
  };
};

// Определение доступных газелей
const getAvailableVehicles = (data) => {
  const {
    weight = 0,
    volume = 0
  } = data;

  const vehicles = [
    {
      id: 1,
      name: 'Газель 3',
      maxWeight: 1500,
      maxVolume: 12,
      type: 'standard',
      available: true,
      priceMultiplier: 1.0
    },
    {
      id: 2,
      name: 'Газель Бизнес',
      maxWeight: 2000,
      maxVolume: 15,
      type: 'business',
      available: true,
      priceMultiplier: 1.2
    },
    {
      id: 3,
      name: 'Экспресс доставка',
      maxWeight: 1500,
      maxVolume: 12,
      type: 'express',
      available: true,
      priceMultiplier: 2.0
    }
  ];

  // Фильтруем по грузоподъемности
  return vehicles.filter(v => weight <= v.maxWeight && volume <= v.maxVolume);
};

module.exports = {
  calculateDeliveryPrice,
  calculateDeliveryTime,
  getAvailableVehicles
};
