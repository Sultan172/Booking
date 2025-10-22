'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'Events',
      [
        {
          name: 'Концерт Rock Festival 2024',
          total_seats: 100,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Технологическая конференция DevCon',
          total_seats: 50,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Выставка современного искусства',
          total_seats: 200,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Мастер-класс по кулинарии',
          total_seats: 30,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Кинофестиваль независимого кино',
          total_seats: 150,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
    await queryInterface.bulkInsert(
      'Bookings',
      [{
        event_id: 1,
        user_id: 'user_001',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 1,
        user_id: 'user_002',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 1,
        user_id: 'user_003',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 2,
        user_id: 'user_001',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 2,
        user_id: 'user_004',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 2,
        user_id: 'user_005',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 3,
        user_id: 'user_006',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 3,
        user_id: 'user_007',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        event_id: 4,
        user_id: 'user_008',
        createdAt: new Date(),
        updatedAt: new Date()
      },],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Events', null, {});
    await queryInterface.bulkDelete('Bookings', null, {});
  },
};
