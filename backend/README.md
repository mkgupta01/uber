# Users API — Register

Endpoint: `POST /users/register`

Description
- Creates a new user account and returns an authentication token.

Request
- Headers: `Content-Type: application/json`
- Body (JSON):

```json
{
  "fullname": {
    "firstname": "string (min 3)",
    "lastname": "string"
  },
  "email": "user@example.com",
  "password": "yourPassword"
}
```

Validation (implemented in route/controller)
- `email` — must be a valid email address (`express-validator` `.isEmail()`).
- `fullname.firstname` — minimum length 3 characters (`express-validator`).
- `password` — minimum length 6 characters (route-level validation).

Model-level constraints (Mongoose)
- `fullname.lastname` is required by the Mongoose model and must be provided.
- The Mongoose `password` field has a `minLength: 8` constraint in the model. Note: route-level validation currently enforces min length 6; if a shorter value passes route validation but violates the model constraint, Mongoose will return an error.

Responses
- 201 Created
  - Description: User created successfully.
  - Body (example):

```json
{
  "message": "User created successfully",
  "user": {
    "_id": "<userId>",
    "fullname": { "firstname": "Jane", "lastname": "Doe" },
    "email": "jane@example.com",
    "socketId": null
  },
  "token": "<jwt-token>"
}
```

- 400 Bad Request
  - Description: Validation errors from `express-validator` (missing/invalid fields).
  - Body (example):

```json
{ "errors": [ { "msg": "Invalid email", "param": "email", "location": "body" } ] }
```

- 409 Conflict
  - Description: Duplicate email (unique index violation). Implementation-dependent — may be returned when the email already exists.
  - Body (example):

```json
{
  "error": "Conflict",
  "message": "Email already in use",
  "field": "email"
}
```

- 500 Internal Server Error
  - Description: Unexpected server or database error.
  - Body (example):

```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred. Please try again later."
}
```

Notes & Tips
- Ensure you send `fullname.lastname` because the Mongoose model requires it even though route-level validation does not currently check it.
- Passwords are hashed before storage (see model/service). The returned `user` object does not include the `password` field (password is excluded by `select: false`).

