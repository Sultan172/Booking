# Booking
![alt text](image.png)

API для бронирования мест на мероприятия с проверкой доступности и запретом двойного бронирования.

## 🚀 Быстрый старт

### 1. Установка и настройка
1.Перейти в папку server
cd ./server

2.Установить зависимости
npm install

3.Создать базу данных (если нужно)
npx sequelize-cli db:create

4.Запустить миграции
npx sequelize-cli db:migrate

5.Заполнить базу тестовыми данными
npx sequelize-cli db:seed:all

### 2. Запуск сервера

npm run dev

### 3. Тестирование в Postman

Method: POST
URL: http://localhost:3000/api/bookings/reserve
Headers: Content-Type: application/json
Body:
{
  "event_id": 5,
  "user_id": "test_user"
}

### 4. Проверка сценариев

✅ Успешное бронирование (event_id: 5)

❌ Повторное бронирование (event_id: 1, user_id: "user_001")

❌ Несуществующее мероприятие (event_id: 999)

❌ Отсутствуют поля (удалить event_id или user_id)