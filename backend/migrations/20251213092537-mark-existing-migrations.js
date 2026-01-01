'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Mevcut sütunlar zaten var, sadece migration kaydı yapıyoruz
    return Promise.resolve();
  },
  down: async (queryInterface, Sequelize) => {
    // Geri alma işlemi gerekmiyor
    return Promise.resolve();
  }
};