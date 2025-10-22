const BookingService = require('../services/Booking.service');
const { Event } = require('../../db/models');
const formatResponse = require('../utils/formatResponse');

class BookingController {
  static async reserve(req, res) {
    const { event_id, user_id } = req.body;

    if (!event_id || !user_id) {
      return res.status(400).json(
        formatResponse(400, 'Validation error', null, {
          event_id: 'Event ID is required',
          user_id: 'User ID is required'
        })
      );
    }

    try {
      const event = await Event.findByPk(event_id);
      if (!event) {
        return res.status(404).json(
          formatResponse(404, 'Мероприятие не найдено', null, 'Мероприятие не найдено')
        );
      }

      const existingBooking = await BookingService.getByEventAndUser(event_id, user_id);
      if (existingBooking) {
        return res.status(400).json(
          formatResponse(400, 'Пользователь уже забронировал место на это мероприятие', null, 'Пользователь уже забронировал место на это мероприятие')
        );
      }

      const currentBookingsCount = await BookingService.getBookingsCount(event_id);
      if (currentBookingsCount >= event.total_seats) {
        return res.status(400).json(
          formatResponse(400, 'Нет свободных мест', null, 'Нет свободных мест')
        );
      }

      const newBooking = await BookingService.create({
        event_id,
        user_id,
      });

      if (!newBooking) {
        return res.status(500).json(
          formatResponse(500, 'Не удалось создать бронирование', null, 'Не удалось создать бронирование')
        );
      }

      return res.status(201).json(
        formatResponse(201, 'Место успешно забронировано', {
          booking: {
            id: newBooking.id,
            event_id: newBooking.event_id,
            user_id: newBooking.user_id,
            created_at: newBooking.createdAt
          },
          event: {
            id: event.id,
            name: event.name,
            total_seats: event.total_seats,
            available_seats: event.total_seats - currentBookingsCount - 1
          }
        })
      );
    } catch (error) {
      console.log('ОШИБКА', error.message);
      res.status(500).json(
        formatResponse(500, 'Внутренняя ошибка сервера', null, error.message)
      );
    }
  }
}

module.exports = BookingController;