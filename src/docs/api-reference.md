# API Reference

The Family App provides a comprehensive API to manage family-related functionalities. Below is the detailed reference of available API endpoints.

## Authentication

- **Login**
  - `POST /api/auth/login`
  - **Request Body**:
    - `username`: string (required)
    - `password`: string (required)
  - **Response Codes**:
    - `200`: Login successful.
    - `401`: Unauthorized access.

- **Register**
  - `POST /api/auth/register`
  - **Request Body**:
    - `username`: string (required)
    - `email`: string (required)
    - `password`: string (required)
  - **Response Codes**:
    - `201`: Registration successful.
    - `400`: Bad request.

## Family Management

- **Get Family Details**
  - `GET /api/family`
  - **Response Codes**:
    - `200`: Success.

- **Create Family**
  - `POST /api/family`
  - **Request Body**:
    - `name`: string (required)
  - **Response Codes**:
    - `201`: Family created.

- **Update Family**
  - `PUT /api/family/:id`
  - **Parameters**:
    - `id`: integer (required)
  - **Request Body**:
    - `name`: string
  - **Response Codes**:
    - `200`: Family updated.

- **Delete Family**
  - `DELETE /api/family/:id`
  - **Parameters**:
    - `id`: integer (required)
  - **Response Codes**:
    - `204`: Family deleted.

## Events

- **Get Events**
  - `GET /api/events`
  - **Response Codes**:
    - `200`: Success.

- **Create Event**
  - `POST /api/events`
  - **Request Body**:
    - `title`: string
    - `description`: string
    - `start_time`: string (date-time)
    - `end_time`: string (date-time)
  - **Response Codes**:
    - `201`: Event created.

- **Update Event**
  - `PUT /api/events/:id`
  - **Parameters**:
    - `id`: integer (required)
  - **Request Body**:
    - `title`: string
    - `description`: string
    - `start_time`: string (date-time)
    - `end_time`: string (date-time)
  - **Response Codes**:
    - `200`: Event updated.

- **Delete Event**
  - `DELETE /api/events/:id`
  - **Parameters**:
    - `id`: integer (required)
  - **Response Codes**:
    - `204`: Event deleted.

# Additional API references omitted for brevity...