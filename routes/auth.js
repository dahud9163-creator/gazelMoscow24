const express = require('express');
const router = express.Router();

// Регистрация
router.post('/register', (req, res) => {
  const { email, password, phone, name } = req.body;

  if (!email || !password || !phone || !name) {
    return res.status(400).json({ error: 'Заполните все поля' });
  }

  res.json({
    success: true,
    message: 'Пользователь зарегистрирован',
    user: {
      id: Math.random().toString(36).substr(2, 9),
      email,
      phone,
      name,
      role: 'client'
    },
    token: 'jwt_token_here'
  });
});

// Вход
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email и пароль обязательны' });
  }

  res.json({
    success: true,
    message: 'Вы вошли в систему',
    token: 'jwt_token_here',
    user: {
      id: 'user_123',
      email,
      name: 'Иван Петров'
    }
  });
});

// Выход
router.post('/logout', (req, res) => {
  res.json({ success: true, message: 'Вы вышли из системы' });
});

module.exports = router;
