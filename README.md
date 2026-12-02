# CTINASSL_Activity
# BahalaNa
# Joung Yop Kim & Joseph Gabriel Lontoc
# INF245

## Running the app

1. Start MongoDB locally (`mongodb://localhost:27017/INF245MWA`).
2. From the project root, run `npm install` once. It also installs `Server` and `Client`.
3. Run `npm run dev`. It starts the server (port 8000) and the client together. Open the Local link it prints (Vite proxies `/api` to the server).

To run only one side: `npm run server` or `npm run client`. The `start-server.bat` and `start-client.bat` files still work but are no longer needed.

## Staff Portal login (`/users`)

| Method | Route | Does |
| --- | --- | --- |
| POST | `/users/create` | Create a user (`name, email, password`, optional `staffId`). Password is stored hashed. |
| POST | `/users/login` | Log in with `staffId, password` |
| POST | `/users/forgot-password` | Validates `email`. No reset email is sent yet. |

Log in at `http://localhost:5173/login` with the Staff ID and password of a created user.

## Patient CRUD API (`/patients`)

| Method | Route | Does |
| --- | --- | --- |
| GET | `/patients` | List all patients (most urgent first) |
| GET | `/patients/:id` | Get one patient |
| POST | `/patients/create` | Create a patient (`name, age, sex, complaint, level`). Queue no. is generated. |
| PUT | `/patients/update/:id` | Update any of `name, age, sex, complaint, level, status` |
| DELETE | `/patients/:id` | Delete a patient |

## Testing in Postman

1. Start MongoDB, then `cd Server && npm run dev`. Wait for `MongoDB connected` and `Server is running on http://localhost:8000`.
2. In Postman: **Import** → `Server/postman/TriageHIS.postman_collection.json`.
3. Run the **Patients** folder top to bottom (or use **Run collection**). "Create patient" saves the new id into `{{patientId}}`, which the later requests use.
4. Check the data in MongoDB Compass: database `INF245MWA`, collection `patients`.
