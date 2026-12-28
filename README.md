# TaskFlow

A simple task management application built using the MERN stack for the Frigga Cloud internship assessment.

## Features

- Create, edit and delete tasks
- Set priority, status and due date
- Search and filter tasks
- Track task progress
- Form validation and error handling

## Tech Stack

React, Vite, Node.js, Express.js, MongoDB, Mongoose and CSS.

## Architecture

- Frontend: React components, dashboard and API services.
- Backend: Express routes, controllers and Mongoose models.
- Database: MongoDB Atlas for task storage.

The frontend communicates with the backend through REST APIs.

## Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference and add your MongoDB connection string.

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## Testing

- Postman: 16/16 assertions passed
- ESLint: Passed
- Production build: Successful
- Core CRUD operations tested through the browser

The Postman collection is available in the `postman` folder. Set `baseUrl` to `http://localhost:5001` and run the requests in order.

## Screenshots

![Dashboard](screenshots/dashboard.jpg)

![Create Task](screenshots/create-task.jpg)

![Edit Task](screenshots/edit-task.jpg)

![API Tests](screenshots/api-tests.png)

## CodeZero Usage

| Activity | Assistance | Verification |
|---|---|---|
| Express setup | Server and health endpoint | Tested endpoint and resolved port conflict |
| MongoDB connection | Mongoose configuration | Verified database connection |
| CRUD APIs | Schema, controllers and routes | Tested using curl and Postman |

I reviewed the generated code and made changes where needed. After reaching the OpenRouter free request limit, I continued development with ChatGPT assistance.

## Limitations

- No user authentication
- Client-side search and filtering
- No automated frontend tests
- Currently runs locally

## Author

Maseera Baig
