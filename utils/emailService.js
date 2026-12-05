const nodemailer = require('nodemailer');

// Настройка для Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER || 'dahud9162@gmail.com',
    pass: process.env.GMAIL_PASSWORD || 'your_app_password_here'
  }
});

// Отправить email о новом заказе
const sendNewOrderEmail = async (orderData) => {
  try {
    const mailOptions = {
      from: process.env.GMAIL_USER || 'dahud9162@gmail.com',
      to: process.env.GMAIL_USER || 'dahud9162@gmail.com',
      subject: `🚚 НОВЫЙ ЗАКАЗ: ${orderData.orderId}`,
      html: `
        <div style="font-family: Arial; background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
          <h2 style="color: #004e89;">📦 Новый заказ грузоперевозки!</h2>
          
          <div style="background-color: white; padding: 20px; border-radius: 5px; margin: 10px 0;">
            <h3 style="color: #ff6b35;">Информация о клиенте:</h3>
            <p><strong>Имя:</strong> ${orderData.clientName}</p>
            <p><strong>Телефон:</strong> <a href="tel:${orderData.clientPhone}">${orderData.clientPhone}</a></p>
          </div>

          <div style="background-color: white; padding: 20px; border-radius: 5px; margin: 10px 0;">
            <h3 style="color: #ff6b35;">Маршрут:</h3>
            <p><strong>Откуда:</strong> ${orderData.fromAddress}</p>
            <p><strong>Куда:</strong> ${orderData.toAddress}</p>
          </div>

          <div style="background-color: white; padding: 20px; border-radius: 5px; margin: 10px 0;">
            <h3 style="color: #ff6b35;">Характеристики груза:</h3>
            <p><strong>Вес:</strong> ${orderData.weight} кг</p>
            <p><strong>Объем:</strong> ${orderData.volume} м³</p>
            <p><strong>Описание:</strong> ${orderData.description || 'Не указано'}</p>
          </div>

          <div style="background-color: #fff3cd; padding: 20px; border-radius: 5px; margin: 10px 0;">
            <h3 style="color: #ff6b35;">💰 Стоимость доставки:</h3>
            <p style="font-size: 24px; font-weight: bold; color: #004e89;">${orderData.totalPrice} ₽</p>
            <p style="font-size: 12px; color: #666;">
              <strong>Развернуто:</strong><br>
              Базовая цена: ${orderData.priceBreakdown?.base || 500} ₽<br>
              По расстоянию: ${orderData.priceBreakdown?.byDistance || 0} ₽<br>
              По весу: ${orderData.priceBreakdown?.byWeight || 0} ₽<br>
              По объему: ${orderData.priceBreakdown?.byVolume || 0} ₽
            </p>
          </div>

          <div style="background-color: #d4edda; padding: 20px; border-radius: 5px; margin: 10px 0;">
            <h3 style="color: #155724;">📋 Статус заказа:</h3>
            <p><strong>ID заказа:</strong> ${orderData.orderId}</p>
            <p><strong>Статус:</strong> ${orderData.status}</p>
            <p><strong>Время создания:</strong> ${new Date(orderData.createdAt).toLocaleString('ru-RU')}</p>
          </div>

          <div style="background-color: #cfe2ff; padding: 20px; border-radius: 5px; margin: 10px 0;">
            <h3 style="color: #084298;">⚡ Действия:</h3>
            <p>
              <a href="https://gazel-moscow.onrender.com/api/orders/${orderData.orderId}" 
                 style="background-color: #004e89; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Просмотреть заказ
              </a>
            </p>
          </div>

          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="font-size: 12px; color: #666; text-align: center;">
            Это автоматическое сообщение от сайта gazel-moscow.onrender.com<br>
            Не отвечайте на это письмо
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Email отправлен на: ' + (process.env.GMAIL_USER || 'dahud9162@gmail.com'));
    return true;
  } catch (error) {
    console.error('❌ Ошибка при отправке email:', error.message);
    return false;
  }
};

module.exports = { sendNewOrderEmail };
