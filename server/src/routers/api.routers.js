const apiRouter = require('express').Router();
const formatResponse = require('../utils/formatResponse');
const bookingRouter = require('./bookings.router');

apiRouter.use('/bookings', bookingRouter);

apiRouter.use((req, res) => {
  res
    .status(404)
    .json(formatResponse(404, 'Ресурс не найден', null, 'Ресурс не найден'));
});
module.exports = apiRouter;
