# StudySpot

StudySpot is an hourly study-space booking application for university students in Alexandria. The directory, room details, prices and bookings are served by an Express API and stored in MongoDB. Both landing-page themes use the same live directory.

## Run locally

Install Node.js 24 with npm and start a local MongoDB Community Server. From the folder containing this README, run:

```sh
npm install
npm run seed
npm run dev
```

Open http://127.0.0.1:3000/. Use /?theme=dark for the dark Home page and /manage.html to manage listings. The server binds to the local computer. The management page is intended for a classroom demonstration and has no login.

Express serves both the frontend and API. The default database is `mongodb://127.0.0.1:27017/studyspot_phase2`. To use another MongoDB database or port, copy `backend/.env.example` to `backend/.env` and edit `MONGODB_URI` or `PORT`. Keep database credentials outside the repository. Seeding inserts missing starter records by stable ID and preserves edits to existing records.

## Project layout and stack

- `frontend/` contains plain HTML, CSS, JavaScript, local fonts and images. Pages use the browser Fetch API.
- `backend/server.js` starts the Node.js/Express server and defines the routes. Mongoose models in `backend/models/` validate the documents and define indexes.
- `backend/data.js` contains ten fictional study spaces and sample one-hour times. `backend/seed.js` inserts the starter spaces into MongoDB.
- The database stores the price and space name at booking time. A unique index protects each space/date/hour combination. The server generates dates using Alexandria local time. A browser cookie identifies the visitor for My Bookings and cancellation. Clearing cookies loses access to that browser's booking list.
- `screenshots/` contains captures of the running application.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /api/spaces | List spaces. Optional filters: area and maxPrice. |
| GET | /api/spaces/:id | Read one space, its hourly price and available/booked slots. |
| POST | /api/spaces | Create a space. |
| PUT | /api/spaces/:id | Replace the editable listing fields. |
| DELETE | /api/spaces/:id | Delete a space if it has no bookings. |
| GET | /api/bookings | List booking records. Add ?mine=1 to select the current browser's bookings. |
| POST | /api/bookings | Create a booking using spaceId, date and hour. The server determines the total. |
| DELETE | /api/bookings/:id | Cancel a booking owned by the current visitor. |
| GET | /api/reviews | Load the editorial testimonials shown by the Home carousel. |

Send JSON for POST and PUT. A space requires name, area, location, description, price, amenities, photo and alt. The Manage form lists supported local images. Use the date and numeric hour returned by the details route when making a booking. Invalid input or malformed IDs return 400. Missing records return 404. Booking conflicts and deletion of a booked space return 409.

## Team

Replace these seven rows with each member's actual full name, university student ID and main contribution before submission.

| Member | Full name | Student ID | Main contribution |
| --- | --- | --- | --- |
| 1 | To fill | To fill | To fill |
| 2 | To fill | To fill | To fill |
| 3 | To fill | To fill | To fill |
| 4 | To fill | To fill | To fill |
| 5 | To fill | To fill | To fill |
| 6 | To fill | To fill | To fill |
| 7 | To fill | To fill | To fill |

## Screenshots

[Light Home](screenshots/home-light.png) and [Dark Home](screenshots/home-dark.png)

[Browse spaces](screenshots/browse.png), [Space details](screenshots/details.png), [My Bookings](screenshots/bookings.png), and [Manage spaces](screenshots/manage.png)
