# A2: Student Clubs and Attendance (variant 20)

Rustam Yakubov, 250890

Express 5 MVC application for managing student clubs and calculating attendance.

## Run
```
npm install
npm start
npm test
```
Open http://localhost:3000

## Structure
routes → controllers → services → models (repositories) → JSON files

## Routes
| Method | Path | Purpose |
|---|---|---|
| GET | /, /about | pages |
| GET, POST | /calculator | calculator and history |
| GET, POST | /clubs | list, create |
| GET | /clubs/new, /clubs/:id, /clubs/:id/edit | forms, details |
| POST | /clubs/:id, /clubs/:id/delete | update, delete |
| GET | /api/clubs, /api/clubs/:id | clubs JSON |
| GET | /api/calculate, /api/history, /api/history.csv | calculator and history |

List query: `q`, `category`, `sort=name|memberCount`, `order=asc|desc`.

## Business rules
- Club name must be unique (409).
- Member count cannot exceed capacity (400).

## AI usage
ChatGPT was used as an assistance tool during the project development.

It was used for:

    Helping with the visual design and formatting of the project.
    Assisting with writing and structuring the README documentation.

The application logic and project implementation were developed and reviewed by the student.


Author

Rustam Yakubov

Project: Attendance Calculator
