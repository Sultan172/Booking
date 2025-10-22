const { Booking } = require('../../db/models');

class BookingService {
  static async create(bookingData) {
    try {
      return await Booking.create(bookingData);
    } catch (error) {
      console.error('BookingService.create error:', error);
      throw error;
    }
  }

  static async getByEventAndUser(event_id, user_id) {
    try {
      return await Booking.findOne({
        where: { event_id, user_id }
      });
    } catch (error) {
      console.error('BookingService.getByEventAndUser error:', error);
      throw error;
    }
  }

  static async getBookingsCount(event_id) {
    try {
      return await Booking.count({
        where: { event_id }
      });
    } catch (error) {
      console.error('BookingService.getBookingsCount error:', error);
      throw error;
    }
  }
}

module.exports = BookingService;