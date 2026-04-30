import http from 'k6/http';
import { check, sleep } from 'k6';

// k6 configurations
export const options = {
  stages: [
    { duration: '30s', target: 50 },  // Ramp up traffic
    { duration: '1m', target: 200 },  // Flash sale spike
    { duration: '30s', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests should be below 500ms
    http_req_failed: ['rate<0.05'],   // Less than 5% failure rate
  },
};

const BASE_URL = 'http://localhost:5000'; // Target local exposed backend port initially, or Ingress URL

export default function () {
  // 1. Visit Health API
  let healthRes = http.get(`${BASE_URL}/health`);
  check(healthRes, { 'health status is 200': (r) => r.status === 200 });

  // 2. Fetch Products
  let productsRes = http.get(`${BASE_URL}/api/products`);
  check(productsRes, { 'retrieved products': (r) => r.status === 200 });
  
  sleep(1); // Simulate user thinking time
  
  // 3. Dummy Checkout Process
  const orderPayload = JSON.stringify({
    items: [
      { id: 1, quantity: 2 }
    ],
    total: 2598.00
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  let orderRes = http.post(`${BASE_URL}/api/orders`, orderPayload, params);
  check(orderRes, { 'order placed successfully': (r) => r.status === 201 });
  
  sleep(2);
}
