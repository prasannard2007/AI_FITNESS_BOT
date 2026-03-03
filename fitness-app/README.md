# Fitness App Backend (Node.js + Express + Oracle)

## 1) Install dependencies
```bash
cd fitness-app
npm install
```

## 2) Configure environment
Update `.env` with your Oracle XE credentials:
```env
DB_USER=fitness_app
DB_PASSWORD=your_password
DB_CONNECT=localhost/XE
PORT=3000
```

## 3) Ensure sequences exist (example)
```sql
CREATE SEQUENCE app_user_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE personal_info_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE diet_plan_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE workout_plan_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE workout_session_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE chat_message_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE health_record_seq START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE progress_tracker_seq START WITH 1 INCREMENT BY 1;
```

## 4) Start server
```bash
npm run dev
# or
npm start
```

## API base URL
`http://localhost:3000/api`

Each resource supports:
- `GET /` (all records)
- `GET /:id` (single record)
- `POST /`
- `PUT /:id`
- `DELETE /:id`

Resources:
- `/users`
- `/personal`
- `/diet`
- `/workout`
- `/session`
- `/chat`
- `/health`
- `/progress`
