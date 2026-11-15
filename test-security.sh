#!/bin/bash

# Test script for security hardening verification

BASE_URL="http://localhost:3000"

echo "=== Security Hardening Test Suite ==="
echo ""

# Test 1: Get CSRF Token
echo "1. Testing CSRF Token Generation..."
CSRF_RESPONSE=$(curl -s -i -X GET "$BASE_URL/api/csrf-token")
CSRF_TOKEN=$(echo "$CSRF_RESPONSE" | grep '"token"' | sed 's/.*"token":"\([^"]*\)".*/\1/')
echo "   CSRF Token obtained: ${CSRF_TOKEN:0:20}..."
echo ""

# Test 2: Invalid Data Rejection
echo "2. Testing Invalid Data Rejection (Contact)..."
INVALID_EMAIL_RESPONSE=$(curl -s -X POST "$BASE_URL/api/contact" \
  -H "Content-Type: application/json" \
  -H "x-csrf-token: $CSRF_TOKEN" \
  -d '{
    "name": "Test User",
    "email": "invalid-email",
    "message": "This is a test"
  }')
echo "   Response: $INVALID_EMAIL_RESPONSE"
echo ""

# Test 3: Past Date Rejection (Booking)
echo "3. Testing Past Date Rejection..."
PAST_DATE=$(date -d "yesterday" +%Y-%m-%d)
PAST_DATE_RESPONSE=$(curl -s -X POST "$BASE_URL/api/bookings" \
  -H "Content-Type: application/json" \
  -H "x-csrf-token: $CSRF_TOKEN" \
  -d "{
    \"name\": \"Test User\",
    \"email\": \"test@example.com\",
    \"phone\": \"+1234567890\",
    \"message\": \"Test booking with past date\",
    \"package\": \"professional\",
    \"eventDate\": \"$PAST_DATE\"
  }")
echo "   Response: $PAST_DATE_RESPONSE"
echo ""

# Test 4: Rate Limiting (5 requests per hour)
echo "4. Testing Rate Limiting (6 rapid requests should trigger 429)..."
for i in {1..6}; do
  RATE_LIMIT_RESPONSE=$(curl -s -X POST "$BASE_URL/api/contact" \
    -H "Content-Type: application/json" \
    -H "x-csrf-token: $CSRF_TOKEN" \
    -d '{
      "name": "Rate Test",
      "email": "rate@test.com",
      "message": "Rate limit test message"
    }')
  STATUS=$(echo "$RATE_LIMIT_RESPONSE" | grep -o '"success":[^,}]*' | head -1)
  echo "   Request $i: $STATUS"
done
echo ""

# Test 5: CSRF Token Validation
echo "5. Testing CSRF Token Validation..."
NO_CSRF_RESPONSE=$(curl -s -X POST "$BASE_URL/api/contact" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "Test without CSRF token"
  }')
echo "   Response (no token): $NO_CSRF_RESPONSE"
echo ""

echo "=== Test Suite Complete ==="
