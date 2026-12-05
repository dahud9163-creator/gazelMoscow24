// Показать форму заказа
function showOrderForm() {
  const section = document.getElementById('order-section');
  section.classList.remove('hidden');
  section.scrollIntoView({ behavior: 'smooth' });
}

// Перейти к заказу (используется для кнопок "Выбрать")
function goToOrder() {
  showOrderForm();
}

// Показать окно входа
document.getElementById('login-btn').addEventListener('click', () => {
  document.getElementById('login-modal').classList.remove('hidden');
});

// Закрыть модальное окно
function closeModal() {
  document.getElementById('login-modal').classList.add('hidden');
}

// Закрыть модальное окно при клике вне его
window.addEventListener('click', (e) => {
  const modal = document.getElementById('login-modal');
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});

// Показать форму регистрации
function showRegister() {
  alert('Форма регистрации будет добавлена позже');
}

// Расчет стоимости при изменении веса
document.getElementById('weight')?.addEventListener('input', calculatePrice);
document.getElementById('from')?.addEventListener('input', calculatePrice);
document.getElementById('to')?.addEventListener('input', calculatePrice);

function calculatePrice() {
  const weight = parseFloat(document.getElementById('weight').value) || 0;
  const basePrice = 500;
  const weightPrice = weight * 10; // 10 рублей за кг
  
  // Примерная цена без учета расстояния (для демонстрации)
  const totalPrice = basePrice + weightPrice;
  
  document.getElementById('price').textContent = totalPrice.toLocaleString('ru-RU');

  // Расчет времени приезда
  calculateArrivalTime();
}

function calculateArrivalTime() {
  // Минимум 1 час, максимум 2.5 часа
  const minTime = 60; // минуты
  const maxTime = 150; // минуты
  
  // Генерируем случайное время от 1 до 2.5 часов
  const randomTime = Math.floor(Math.random() * (maxTime - minTime + 1)) + minTime;
  
  const hours = Math.floor(randomTime / 60);
  const minutes = randomTime % 60;
  
  let timeText = '';
  if (hours === 1 && minutes === 0) {
    timeText = '~1 час';
  } else if (hours === 1) {
    timeText = `~1 час ${minutes} мин`;
  } else if (hours === 2 && minutes === 0) {
    timeText = '~2 часа';
  } else {
    timeText = `~${hours} часа ${minutes} мин`;
  }
  
  document.getElementById('arrivalTime').textContent = timeText;
}

// Обработка формы заказа
document.getElementById('order-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const orderData = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    from: document.getElementById('from').value,
    to: document.getElementById('to').value,
    weight: parseFloat(document.getElementById('weight').value) || 0,
    volume: parseFloat(document.getElementById('volume').value) || 0,
    description: document.getElementById('description').value
  };

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });

    const data = await response.json();
    
    if (data.success) {
      alert(`Заказ создан! ID: ${data.orderId}\nСтоимость: ${data.totalPrice} ₽`);
      document.getElementById('order-form').reset();
      document.getElementById('price').textContent = '500';
    } else {
      alert('Ошибка при создании заказа: ' + (data.error || 'Неизвестная ошибка'));
    }
  } catch (error) {
    console.error('Ошибка:', error);
    alert('Ошибка при отправке заказа');
  }
});

// Обработка входа
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = e.target[0].value;
  const password = e.target[1].value;

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    
    if (data.success) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert(`Добро пожаловать, ${data.user.name}!\n\nДля поддержки: dahud9162@gmail.com`);
      closeModal();
      updateUIAfterLogin();
    } else {
      alert('Ошибка входа: ' + (data.error || 'Неверные учетные данные'));
    }
  } catch (error) {
    console.error('Ошибка:', error);
    alert('Ошибка при входе');
  }
});

// Обновить UI после входа
function updateUIAfterLogin() {
  const loginBtn = document.getElementById('login-btn');
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (user) {
    loginBtn.textContent = `${user.name} (Выход)`;
    loginBtn.onclick = logout;
  }
}

// Выход
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  location.reload();
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  updateUIAfterLogin();
  
  // Инициализация карты (если Яндекс.Карты загружены)
  if (typeof ymaps !== 'undefined') {
    ymaps.ready(initMap);
  }
});

// Инициализация Яндекс.Карты
function initMap() {
  const myMap = new ymaps.Map('map', {
    center: [55.7558, 37.6173], // Москва
    zoom: 11,
    controls: ['zoomControl', 'fullscreenControl']
  });

  // Пример маркеров
  const placemark1 = new ymaps.Placemark([55.7558, 37.6173], {
    hintContent: 'Москва, Красная площадь'
  });
  
  myMap.geoObjects.add(placemark1);
}

// Переключение темы (опционально)
function toggleTheme() {
  document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Загрузка темы
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
  }
});
