import { test, expect } from '@playwright/test';

let token: string;

test.beforeAll(async ({ request }) => {
  const res = await request.post('/api/auth/login', {
    data: {
      email: process.env.TEST_EMAIL,
      password: process.env.TEST_PASSWORD,
    },
  });
  expect(res.status()).toBe(200);
  const body = await res.json();
  token = body.token;
});

test('authenticated request returns 200 with valid CORS header', async ({ request }) => {
  const res = await request.get('/api/dashboard', {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(res.status()).toBe(200);
  expect(res.headers()['access-control-allow-origin']).toBe(
    'https://app.physiciancopilot.com'
  );
});

test('unauthenticated request returns 401', async ({ request }) => {
  const res = await request.get('/api/dashboard');
  expect(res.status()).toBe(401);
});

test('invalid token returns 401 not 500', async ({ request }) => {
  const res = await request.get('/api/dashboard', {
    headers: { Authorization: 'Bearer invalidtoken' },
  });
  expect(res.status()).toBe(401);
});
