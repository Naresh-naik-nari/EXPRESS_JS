# Daily Standup Tracker - Full Stack MERN Application

A complete full-stack web application for tracking daily standup meetings and team progress using the MERN (MongoDB, Express, React, Node.js) stack.

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Daily Standup Logging**: Create, read, update, and delete daily standup entries
- **Responsive Design**: Mobile-friendly interface with modern UI
- **Real-time Updates**: Instant feedback on CRUD operations
- **Date Filtering**: Filter logs by specific dates
- **User Management**: Individual user accounts with personal log history

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - Object Data Modeling (ODM)
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS Modules** - Styling

## 📁 Project Structure

```
task_2/
├── server.js                 # Main server file
├── package.json             # Backend dependencies
├── .env.example            # Environment variables template
├── controllers/            # Route handlers
│   ├── logincontroller.js
│   ├── registercontroller.js
│   └── logscontrolles.js
├── models/                 # Database schemas
│   ├── registermodel.js
│   └── logs.js
├── routers/                # API routes
│   ├── loginrouter.js
│   ├── registerrouter.js
│   └── logrouter.js
├── middleware/             # Authentication middleware
│   └── auth.js
└── view/                   # Frontend React app
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── DailyStandup.jsx
    │   │   ├── LogForm.jsx
    │   │   ├── LogList.jsx
    │   │   └── LogItem.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task_2
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd view
   npm install
   cd ..
   ```

4. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/task2
   JWT_SECRET=your-secret-key-here
   PORT=5000
   ```

5. **Start MongoDB**
   Make sure MongoDB is running on your system.

6. **Start the backend server**
   ```bash
   npm start
   ```

7. **Start the frontend development server**
   ```bash
   cd view
   npm run dev
   ```

## 🌐 Usage

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

### User Flow

1. **Register**: Create a new account with username, email, and password
2. **Login**: Access your account with your credentials
3. **Dashboard**: View your personalized dashboard
4. **Daily Standup**: Create and manage your daily standup logs

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user and receive JWT token

#### Logs
- `GET /api/logs` - Get all logs for authenticated user
- `POST /api/logs` - Create new log entry
- `PUT /api/logs/:id` - Update existing log
- `DELETE /api/logs/:id` - Delete log entry

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication. After successful login, the token is stored in localStorage and included in the Authorization header for all protected API requests.

## 📝 Daily Standup Format

Each daily standup log includes:
- **Date**: The date of the standup
- **Yesterday**: What was accomplished the previous day
- **Today**: Plans for the current day
- **Blockers**: Any obstacles or issues faced

## 🧪 Testing

To test the application:

1. **Register a new user** at `/register`
2. **Login** with your credentials at `/login`
3. **Create daily standup logs** on the dashboard
4. **Edit and delete** logs as needed
5. **Filter logs** by date

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Ensure MongoDB connection is configured
3. Deploy using services like Heroku, AWS, or DigitalOcean

### Frontend Deployment
1. Build the frontend: `cd view && npm run build`
2. Deploy the `dist` folder to services like Netlify, Vercel, or GitHub Pages
3. Update API URLs to point to your backend

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Built with the MERN stack
- Inspired by agile daily standup practices
- Thanks to the open-source community for the tools and libraries
