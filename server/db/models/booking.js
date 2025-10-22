'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate({Event}) {
  Booking.belongsTo(Event, { foreignKey: 'event_id', as: 'event'})
    }
  }
  Booking.init({
    event_id: DataTypes.INTEGER,
    user_id: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Booking',
  });
  return Booking;
};