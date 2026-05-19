import { test, expect } from '@playwright/test';

test.describe('API contract validation', () => {
  let token: string;

  test.beforeAll(async ({ request }) => {
    const res = await request.post('/api/auth/login', {
      data: {
        email: process.env.TEST_EMAIL,
        password: process.env.TEST_PASSWORD,
      },
    });
    const body = await res.json();
    token = body.token;
  });

  test('dashboard response schema is correct', async ({ request }) => {
    const res = await request.get('/api/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('patientList');
    expect(Array.isArray(body.patientList)).toBe(true);
  });

  test('error responses include message field', async ({ request }) => {
    const res = await request.post('/api/notes', {
      headers: { Authorization: `Bearer ${token}` },
      data: {},
    });
    expect(res.status()).toBeGreaterThanOrEqual(400);
    const body = await res.json();
    expect(body).toHaveProperty('message');
  });

  test('serialization — date fields are ISO 8601 strings', async ({ request }) => {
    const res = await request.get('/api/patients', {
      headers: { Authorization: `Bearer ${token}` },
    });
    const body = await res.json();
    if (body.patients?.length > 0) {
      const dateField = body.patients[0].createdAt;
      expect(() => new Date(dateField)).not.toThrow();
      expect(new Date(dateField).toISOString()).toBe(dateField);
    }
  });
});
