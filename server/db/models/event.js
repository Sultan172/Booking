'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Event extends Model {
    static associate({Booking}) {
     Event.hasMany(Booking, { foreignKey: 'event_id', as: 'bookings'})
    }
  }
  Event.init({
    name: DataTypes.STRING,
    total_seats: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Event',
  });
  return Event;
};