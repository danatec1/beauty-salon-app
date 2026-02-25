'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { getServices, getServiceById, calculateTotal } = require('./app');

describe('getServices', () => {
  it('returns all services', () => {
    const services = getServices();
    assert.ok(Array.isArray(services));
    assert.ok(services.length > 0);
  });

  it('each service has id, name, duration, and price', () => {
    for (const service of getServices()) {
      assert.ok(typeof service.id === 'number');
      assert.ok(typeof service.name === 'string');
      assert.ok(typeof service.duration === 'number');
      assert.ok(typeof service.price === 'number');
    }
  });
});

describe('getServiceById', () => {
  it('returns the correct service for a valid id', () => {
    const service = getServiceById(1);
    assert.equal(service.name, 'Haircut');
    assert.equal(service.price, 25);
  });

  it('returns null for an unknown id', () => {
    assert.equal(getServiceById(999), null);
  });
});

describe('calculateTotal', () => {
  it('returns the sum of prices for given service ids', () => {
    assert.equal(calculateTotal([1, 3]), 55);
  });

  it('returns 0 for an empty list', () => {
    assert.equal(calculateTotal([]), 0);
  });

  it('ignores unknown service ids', () => {
    assert.equal(calculateTotal([1, 999]), 25);
  });
});
