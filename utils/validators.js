// Валидаторы для входных данных

// Проверка телефона
const validatePhone = (phone) => {
  const phoneRegex = /^(\+7|8)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
  return phoneRegex.test(phone);
};

// Проверка email
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Проверка адреса
const validateAddress = (address) => {
  if (!address || typeof address !== 'string') return false;
  if (address.length < 5 || address.length > 200) return false;
  return true;
};

// Проверка пароля
const validatePassword = (password) => {
  if (!password || password.length < 6) return false;
  if (password.length > 50) return false;
  // Должен содержать буквы и цифры
  if (!/[a-zA-Zа-яА-Я]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  return true;
};

// Проверка имени
const validateName = (name) => {
  if (!name || typeof name !== 'string') return false;
  if (name.length < 2 || name.length > 50) return false;
  if (!/^[a-zA-Zа-яА-Я\s\-']+$/.test(name)) return false;
  return true;
};

// Проверка веса
const validateWeight = (weight) => {
  const w = parseFloat(weight);
  if (isNaN(w)) return false;
  if (w < 0 || w > 3000) return false;
  return true;
};

// Проверка объема
const validateVolume = (volume) => {
  const v = parseFloat(volume);
  if (isNaN(v)) return false;
  if (v < 0 || v > 50) return false;
  return true;
};

// Проверка описания груза
const validateDescription = (description) => {
  if (!description || typeof description !== 'string') return true; // опциональное
  if (description.length > 500) return false;
  return true;
};

// Проверка координат
const validateCoordinates = (lat, lng) => {
  const latitude = parseFloat(lat);
  const longitude = parseFloat(lng);
  
  if (isNaN(latitude) || isNaN(longitude)) return false;
  if (latitude < -90 || latitude > 90) return false;
  if (longitude < -180 || longitude > 180) return false;
  
  return true;
};

// Валидация формы заказа
const validateOrderForm = (data) => {
  const errors = {};

  if (!validateName(data.name)) {
    errors.name = 'Укажите корректное имя (2-50 символов)';
  }

  if (!validatePhone(data.phone)) {
    errors.phone = 'Укажите корректный номер телефона';
  }

  if (!validateAddress(data.from)) {
    errors.from = 'Укажите адрес отправления (5-200 символов)';
  }

  if (!validateAddress(data.to)) {
    errors.to = 'Укажите адрес доставки (5-200 символов)';
  }

  if (data.weight && !validateWeight(data.weight)) {
    errors.weight = 'Вес должен быть от 0 до 3000 кг';
  }

  if (data.volume && !validateVolume(data.volume)) {
    errors.volume = 'Объем должен быть от 0 до 50 м³';
  }

  if (!validateDescription(data.description)) {
    errors.description = 'Описание не должно быть более 500 символов';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Валидация регистрации
const validateRegistration = (data) => {
  const errors = {};

  if (!validateName(data.name)) {
    errors.name = 'Укажите корректное имя';
  }

  if (!validateEmail(data.email)) {
    errors.email = 'Укажите корректный email';
  }

  if (!validatePhone(data.phone)) {
    errors.phone = 'Укажите корректный номер телефона';
  }

  if (!validatePassword(data.password)) {
    errors.password = 'Пароль должен быть от 6 до 50 символов, содержать буквы и цифры';
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Пароли не совпадают';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

module.exports = {
  validatePhone,
  validateEmail,
  validateAddress,
  validatePassword,
  validateName,
  validateWeight,
  validateVolume,
  validateDescription,
  validateCoordinates,
  validateOrderForm,
  validateRegistration
};
