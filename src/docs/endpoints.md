# API Endpoints Documentation

## Family Endpoints

- `GET /api/family`
  - Retrieve family details.
  - **Response Codes**:
    - `200`: Family details successfully retrieved.

- `POST /api/family`
  - Create a new family.
  - **Request Body**:
    - `name`: string (required)
  - **Response Codes**:
    - `201`: Family successfully created.

- `PUT /api/family/:id`
  - Update family details.
  - **Parameters**:
    - `id`: integer (required)
  - **Request Body**:
    - `name`: string
  - **Response Codes**:
    - `200`: Family details successfully updated.

- `DELETE /api/family/:id`
  - Delete a family.
  - **Parameters**:
    - `id`: integer (required)
  - **Response Codes**:
    - `204`: Family successfully deleted.

## Event Endpoints

- `GET /api/events`
  - Retrieve events for a family.
  - **Response Codes**:
    - `200`: Events successfully retrieved.

- `POST /api/events`
  - Create a new event.
  - **Request Body**:
    - `title`: string
    - `description`: string
    - `start_time`: string (date-time)
    - `end_time`: string (date-time)
  - **Response Codes**:
    - `201`: Event successfully created.

- `PUT /api/events/:id`
  - Update an event.
  - **Parameters**:
    - `id`: integer (required)
  - **Request Body**:
    - `title`: string
    - `description`: string
    - `start_time`: string (date-time)
    - `end_time`: string (date-time)
  - **Response Codes**:
    - `200`: Event successfully updated.

- `DELETE /api/events/:id`
  - Delete an event.
  - **Parameters**:
    - `id`: integer (required)
  - **Response Codes**:
    - `204`: Event successfully deleted.

# Additional endpoints omitted for brevity...