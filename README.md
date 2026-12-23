# Assignment 2: Personal Portfolio Management System with Express.js

**Name:** Gleb Minor
**Group:** SE-2514

## Objective

Develop a backend application with Node.js and Express.js for managing personal portfolio profiles, using MVC architecture, modular routing, middleware and centralized error handling.

## Project Setup

Requirements: Node.js 18 or newer.

```bash
npm install express
node app.js
```

The server runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description | Status codes |
|---|---|---|---|
| GET | `/api/profiles` | Get all profiles | 200, 500 |
| GET | `/api/profiles/:id` | Get one profile | 200, 404, 500 |
| POST | `/api/profiles` | Create a profile | 201, 400, 500 |
| PUT | `/api/profiles/:id` | Update a profile | 200, 400, 404, 500 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200, 404, 500 |

Request body for POST and PUT (all fields are required, `id` is assigned by the server):

```json
{
  "name": "Aidar",
  "email": "aidar@aitu.kz",
  "title": "Developer",
  "biography": "Backend student"
}
```

Error response format:

```json
{ "error": "Profile not found" }
```

## Implementation Steps

### Step 1. Project setup and Express server

I initialized the project with `npm init -y`, installed Express with `npm install express` and created a server on port 3000 with JSON parsing through `express.json()`.

**Initial app.js**

![Initial app.js](screenshots/server-init.png)

**Server check in Postman**

![Server check in Postman](screenshots/postman-check.png)

### Step 2. Model

The model stores profiles in a JavaScript array and provides functions to get, create, update and delete them. The data resets when the server restarts.

**profileModel.js, part 1**

![profileModel.js, part 1](screenshots/models1.png)

**profileModel.js, part 2**

![profileModel.js, part 2](screenshots/models2.png)

### Step 3. Controller

The controller receives requests, calls the model and sends JSON responses with the matching status codes. It returns 404 when a profile does not exist.

**profileController.js, part 1**

![profileController.js, part 1](screenshots/controller1.png)

**profileController.js, part 2**

![profileController.js, part 2](screenshots/controller2.png)

### Step 4. Modular routing

Profile routes are defined with `express.Router()` in a separate module and connected to controller functions.

**profileRoutes.js**

![profileRoutes.js](screenshots/routes.png)

### Step 5. Validation middleware

Before creating or updating a profile, the middleware checks that all required fields are non-empty strings and that the email format is valid. Otherwise it returns 400.

**validateProfile.js**

![validateProfile.js](screenshots/validate-profile.png)

### Step 6. Error handling

Unknown routes return 404, malformed JSON returns 400, and unexpected errors return 500. Error details are logged to the console and are not sent to the client.

**errorHandler.js**

![errorHandler.js](screenshots/error-handler.png)

### Step 7. Final server

The final `app.js` connects the profile routes under `/api/profiles` and registers the error-handling middleware after all routes. It contains no business logic.

**Final app.js**

![Final app.js](screenshots/server-final.png)

## Postman Testing

### Test 1. Get all profiles

`GET /api/profiles`, expected status **200**

![Get all profiles](screenshots/test1.png)

### Test 2. Get one profile

`GET /api/profiles/1`, expected status **200**

![Get one profile](screenshots/test2.png)

### Test 3. Create a profile

`POST /api/profiles`, expected status **201**

![Create a profile](screenshots/test3.png)

### Test 4. Update a profile

`PUT /api/profiles/2`, expected status **200**

![Update a profile](screenshots/test4.png)

### Test 5. Delete a profile

`DELETE /api/profiles/2`, expected status **200**

![Delete a profile](screenshots/test5.png)

### Test 6. Profile not found

`GET /api/profiles/2`, expected status **404**

![Profile not found](screenshots/test6.png)

### Test 7. Missing required fields

`POST /api/profiles`, expected status **400**

![Missing required fields](screenshots/test7.png)

### Test 8. Invalid email

`POST /api/profiles`, expected status **400**

![Invalid email](screenshots/test8.png)

### Test 9. Malformed JSON

`POST /api/profiles`, expected status **400**

![Malformed JSON](screenshots/test9.png)

### Test 10. Unknown route

`GET /abc`, expected status **404**

![Unknown route](screenshots/test10.png)

### Test 11. Server error (triggered by a temporary `throw` in the controller)

`GET /api/profiles`, expected status **500**

![Server error (triggered by a temporary throw in the controller)](screenshots/artificial-server-error.png)
![Server error (triggered by a temporary throw in the controller)](screenshots/test11.png)

## Summary

I built a REST API for managing profiles and split it into models, controllers, routes and middleware. During development I fixed several problems: a wrong path to the routes folder, a missing `/` in the route prefix, typos in variable names, and a wrong `findIndex` check that could delete the wrong profile. I learned how a request passes through middleware, how to read error messages in the terminal and how to test status codes in Postman.