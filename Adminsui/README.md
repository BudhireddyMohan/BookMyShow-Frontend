# Adminsui — CineBook Admin Frontend

React + Vite admin frontend for the CineBook / BookMyShow Spring Boot backend.

## Run

1. Extract the `Adminsui` folder.
2. Open a terminal inside the folder containing `package.json`.
3. Run `npm install`.
4. Start the frontend with `npm run dev`.
5. Open http://localhost:5172

Backend should be running at http://localhost:8080.

## Login

Use an existing database account with role `ADMIN` or `SUPERADMIN`.
The login request uses your backend's exact request property names:
`{ "Email": "...", "password": "..." }`.

The frontend reads `accesToken`, `tokentype`, and `userdto` from your current login response.
JWT is sent as `Authorization: Bearer <token>`.

## Implemented screens

- Login and role-based route protection
- Dashboard and admin's own theatres
- Register theatre
- Theatre details and add screen
- Screen details, create seat rows, and display seat layout
- Movie list and movie details
- SUPERADMIN-only add movie
- Create show
- Search shows by movie, city and date
- Search shows by theatre and date
- Show details

## Backend API mapping

| Feature | Method | Endpoint |
|---|---|---|
| Login | POST | `/login` |
| All movies | GET | `/movies` |
| Movie details | GET | `/movies/{movieId}` |
| Add movie (SUPERADMIN) | POST | `/superadmin/AddMovie` |
| All theatres | GET | `/theatres` |
| Theatre details | GET | `/theatres/{theatreId}` |
| My theatres | GET | `/admin/theatres/my` |
| Register theatre | POST | `/admin/RegisterThreater` |
| Screens by theatre | GET | `/theatres/{theatreId}/screens` |
| Screen details | GET | `/screens/{screenId}` |
| Add screen | POST | `/admin/theatres/{theatreId}/addscreens` |
| Seats by screen | GET | `/screens/{screenId}/seats` |
| Create seats | POST | `/admin/screens/{screenId}/createseats` |
| Shows by filters | GET | `/shows?movieId=&city=&date=` |
| Shows by theatre/date | GET | `/theatres/{theatreId}/shows?date=` |
| Show details | GET | `/shows/{showId}` |
| Create show | POST | `/admin/createShows` |

## Important

- Seat creation uses the backend request shape: `rownumber`, `noofseats`, `category`.
- Screen creation uses `Screenname` (capital S).
- Theatre registration uses `userid`, `threatername`, `location`.
- Show creation uses `movieId`, `screenId`, `startingtime`, `endingtime`, `price`.
- This admin UI does not implement user booking endpoints because booking belongs to the customer-facing app.
- If your backend uses a different CORS configuration, allow `http://localhost:5172`.
