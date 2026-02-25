function getServices() {
  return [
    { id: 1, name: 'Haircut', price: 30 },
    { id: 2, name: 'Hair Color', price: 80 },
    { id: 3, name: 'Manicure', price: 25 },
    { id: 4, name: 'Pedicure', price: 35 },
    { id: 5, name: 'Facial', price: 60 },
  ];
}

function getServiceById(id) {
  return getServices().find((s) => s.id === id) || null;
}

function bookAppointment(service, date, clientName) {
  if (!service || !date || !clientName) {
    throw new Error('Missing required booking information');
  }
  return {
    id: Date.now(),
    service,
    date,
    clientName,
    status: 'confirmed',
  };
}

module.exports = { getServices, getServiceById, bookAppointment };
