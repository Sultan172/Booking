const bookingRouter = require('express').Router();
const BookingController = require('../controllers/Booking.controller');

bookingRouter.post('/reserve', BookingController.reserve);

module.exports = bookingRouter;
