const { getServices, getServiceById, bookAppointment } = require('../app');

describe('Beauty Salon App', () => {
  describe('getServices', () => {
    it('returns a list of services', () => {
      const services = getServices();
      expect(Array.isArray(services)).toBe(true);
      expect(services.length).toBeGreaterThan(0);
    });

    it('each service has id, name, and price', () => {
      const services = getServices();
      services.forEach((service) => {
        expect(service).toHaveProperty('id');
        expect(service).toHaveProperty('name');
        expect(service).toHaveProperty('price');
      });
    });
  });

  describe('getServiceById', () => {
    it('returns the correct service by id', () => {
      const service = getServiceById(1);
      expect(service).not.toBeNull();
      expect(service.name).toBe('Haircut');
    });

    it('returns null for an unknown id', () => {
      const service = getServiceById(999);
      expect(service).toBeNull();
    });
  });

  describe('bookAppointment', () => {
    it('creates a confirmed appointment', () => {
      const service = getServiceById(1);
      const appointment = bookAppointment(service, '2026-03-01', 'Jane Doe');
      expect(appointment.status).toBe('confirmed');
      expect(appointment.clientName).toBe('Jane Doe');
      expect(appointment.service.name).toBe('Haircut');
    });

    it('throws when required fields are missing', () => {
      expect(() => bookAppointment(null, '2026-03-01', 'Jane Doe')).toThrow(
        'Missing required booking information'
      );
    });
  });
});
