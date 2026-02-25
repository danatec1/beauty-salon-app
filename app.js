'use strict';

const SERVICES = [
  { id: 1, name: 'Haircut', duration: 30, price: 25 },
  { id: 2, name: 'Hair Coloring', duration: 90, price: 80 },
  { id: 3, name: 'Manicure', duration: 45, price: 30 },
  { id: 4, name: 'Pedicure', duration: 60, price: 40 },
  { id: 5, name: 'Facial', duration: 60, price: 50 },
];

function getServices() {
  return SERVICES;
}

function getServiceById(id) {
  return SERVICES.find((s) => s.id === id) || null;
}

function calculateTotal(serviceIds) {
  return serviceIds.reduce((total, id) => {
    const service = getServiceById(id);
    return service ? total + service.price : total;
  }, 0);
}

module.exports = { getServices, getServiceById, calculateTotal };
