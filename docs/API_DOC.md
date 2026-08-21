# PulseChat API Documentation

Version: 1.0

Base URL:

```text
https://frontend-task-chatapp.onrender.com/api
```

This document describes the API endpoints used by the PulseChat frontend implementation.

---

# Authentication

## POST /auth/login

Authenticate an existing user or automatically create a new account using a phone number.

### Request

```json
{
  "phone": "+8801712345678",
  "name": "Anik Sikder"
}
```

### Response

```json
{
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "Anik Sikder",
    "phone": "+8801712345678"
  }
}
```

---

## GET /auth/me

Returns the currently authenticated user.

### Headers

```text
Authorization: Bearer <token>
```

### Response

```json
{
  "id": "user_id",
  "name": "Anik Sikder",
  "phone": "+8801712345678"
}
```

---

# Users

## GET /users/search

Search users by name or phone number.

### Query Parameters

| Name | Type   | Required |
| ---- | ------ | -------- |
| q    | string | Yes      |

### Example

```text
/users/search?q=anik
```

### Response

```json
[
  {
    "id": "user_id",
    "name": "Anik Sikder",
    "phone": "+8801712345678"
  }
]
```

---

# Conversations

## GET /conversations

Returns all conversations available to the authenticated user.

### Response

```json
[
  {
    "id": "conversation_id",
    "isGroup": false,
    "participants": [],
    "lastMessage": {}
  }
]
```

---

## POST /conversations

Creates or opens a direct conversation.

### Request

```json
{
  "userId": "target_user_id"
}
```

### Response

```json
{
  "id": "conversation_id"
}
```

---

## POST /conversations/group

Creates a new group conversation.

### Request

```json
{
  "name": "Frontend Team",
  "participantIds": [
    "user_1",
    "user_2"
  ]
}
```

### Response

```json
{
  "id": "conversation_id",
  "name": "Frontend Team",
  "isGroup": true
}
```

---

# Messages

## GET /conversations/{conversationId}/messages

Returns conversation message history.

### Query Parameters

| Name   | Type   | Required | Default |
| ------ | ------ | -------- | ------- |
| limit  | number | No       | 50      |
| before | string | No       | -       |

### Example

```text
/conversations/123/messages?limit=50
```

### Response

```json
[
  {
    "id": "message_id",
    "conversationId": "conversation_id",
    "senderId": "user_id",
    "text": "Hello",
    "createdAt": "2026-08-21T13:40:00.000Z"
  }
]
```

---

## POST /messages

Send a new message.

### Request

```json
{
  "conversationId": "conversation_id",
  "text": "Hello team!"
}
```

### Response

```json
{
  "id": "message_id",
  "conversationId": "conversation_id",
  "senderId": "user_id",
  "text": "Hello team!",
  "createdAt": "2026-08-21T13:45:00.000Z"
}
```

---

# Authentication Strategy

The frontend stores the JWT token after login and automatically includes it in all authenticated requests.

Example:

```http
Authorization: Bearer <token>
```

---

# Error Handling

Common error responses handled by the frontend.

| Status Code | Description           |
| ----------- | --------------------- |
| 400         | Bad Request           |
| 401         | Unauthorized          |
| 404         | Resource Not Found    |
| 500         | Internal Server Error |

Fallback error handling is implemented for unexpected API responses.

---

# Frontend Notes

The frontend implementation includes:

* Login and automatic registration flow
* User search
* Direct conversations
* Group conversations
* Message history
* Message sending
* Real-time updates
* Loading states
* Empty states
* Error handling
* Smart auto-scroll behavior

All API interactions are implemented through a centralized API client located at:

```text
src/lib/api.ts
```
