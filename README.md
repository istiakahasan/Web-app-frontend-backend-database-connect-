🖥️ Full-Stack Authentication App
This project is a React + Node.js + MongoDB web application with JWT authentication, supporting registration, login, and a protected profile page.

🧩 Features
| Feature            | Description                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| `Register`         | Form for username and password. Creates a new user in the database.                             |
| `Login`            | Form for username and password. Authenticates user and returns JWT token.                       |
| `Profile`          | Protected route. Accessible only with a valid JWT token. Redirects unauthorized users to login. |
| `Token Storage`    | JWT token stored in `localStorage` for persistence.                                             |
| `Protected Routes` | Uses token in `Authorization` header to access protected backend endpoints.                     |
| `Password Hashing` | User passwords hashed with `bcrypt` before saving in MongoDB.                                   |
| `Redirects`        | Frontend automatically redirects based on authentication state.                                 |

⚙️ Frontend
| Aspect             | Details                                           |
| ------------------ | ------------------------------------------------- |
| `Framework`        | `React`                                           |
| `Routing`          | `react-router-dom`                                |
| `HTTP Client`      | `axios`                                           |
| `State Management` | `useState`, `useEffect`                           |
| `Styling`          | `CSS`                                             |
| `Components`       | `Register.jsx`, `Login.jsx`, `Profile.jsx`        |
| `Token Handling`   | `localStorage.setItem('token', user.data.token')` |
| `Animation`        | Optional CSS animations for login/register forms  |

🖥️ Backend
| Aspect              | Details                                         |
| ------------------- | ----------------------------------------------- |
| `Runtime`           | `Node.js`                                       |
| `Framework`         | `Express.js`                                    |
| `Database ORM`      | `Mongoose`                                      |
| `Auth`              | `JWT (jsonwebtoken)`                            |
| `Password Security` | `bcrypt`                                        |
| `Middleware`        | `passport-jwt` (or custom JWT middleware)       |
| `CORS`              | Enabled for frontend communication              |
| `API Routes`        | `POST /register`, `POST /login`, `GET /profile` |

🗄️ Database
| Database            | Details                                           |
| ------------------- | ------------------------------------------------- |
| `MongoDB`           | NoSQL database for user data                      |
| `User Schema`       | `{ username: String, password: String (hashed) }` |
| `Password Security` | Stored hashed, never plain text                   |

📦 Dependencies

Frontend

react
react-dom
react-router-dom
axios

Backend

express
mongoose
bcrypt
jsonwebtoken
passport
passport-jwt
cors
dotenv


