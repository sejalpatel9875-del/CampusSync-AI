# SkillWave OpenAPI & REST API Specification

Base Endpoint URL: `https://api.skillwave.ai/api/v1`

---

## 1. System Health Check
- **GET** `/api/v1/health`
- **Response `200 OK`**:
  ```json
  {
    "status": "HEALTHY",
    "uptimeSeconds": 1420.5,
    "timestamp": "2026-07-30T18:00:00.000Z",
    "services": {
      "database": "CONNECTED",
      "redisCache": "CONNECTED",
      "videoCDN": "OPERATIONAL"
    }
  }
  ```

---

## 2. Course Catalog Engine
- **GET** `/api/v1/courses?category=Artificial%20Intelligence&query=Agent`
- **Query Parameters**:
  - `category` *(optional)*: Filter by course domain
  - `query` *(optional)*: Title search string
- **Response `200 OK`**:
  ```json
  {
    "success": true,
    "count": 1,
    "data": [
      {
        "id": "course-ai-engine",
        "title": "Full-Stack Autonomous AI Engineering Masterclass",
        "price": 89
      }
    ]
  }
  ```

---

## 3. Order Checkout & Payment Intent
- **POST** `/api/v1/payments/checkout`
- **Headers**: `Content-Type: application/json`, `Authorization: Bearer <JWT_TOKEN>`
- **Payload**:
  ```json
  {
    "courseId": "course-ai-engine",
    "paymentGateway": "STRIPE",
    "couponCode": "SKILLWAVE50"
  }
  ```
- **Response `200 OK`**:
  ```json
  {
    "success": true,
    "orderId": "ORD-17729910",
    "currency": "USD",
    "amount": 52.51,
    "gateway": "STRIPE",
    "clientSecret": "pi_mock_17729910_secret_x9948"
  }
  ```

---

## 4. Webhook Callback Processor
- **POST** `/api/v1/payments/webhook`
- **Headers**: `x-stripe-signature: t=17729910,v1=99482...`
- **Response `200 OK`**:
  ```json
  {
    "success": true,
    "message": "Event processed"
  }
  ```
