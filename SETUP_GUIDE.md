# FileVault - MERN Stack File Upload & Management System

A complete full-stack cloud-based file upload and management system built with the MERN stack (MongoDB, Express, React, Node.js). Upload, manage, and share files securely in the cloud using Cloudinary for storage.

## 🎯 Features

### Authentication & Security
- ✅ User registration and login with JWT authentication
- ✅ Secure password hashing with bcryptjs
- ✅ Protected routes requiring authentication
- ✅ Token-based authorization

### File Management
- ✅ Upload files to Cloudinary (images, videos, documents, audio)
- ✅ File metadata storage in MongoDB
- ✅ View all uploaded files in a dashboard
- ✅ File preview (images/videos)
- ✅ Download files directly
- ✅ Delete files from cloud storage
- ✅ Mark files as favorites
- ✅ Filter files by type (image, video, document, audio)
- ✅ Pagination support

### Frontend UI
- ✅ Responsive design with Tailwind CSS
- ✅ Clean, modern interface
- ✅ Real-time file upload progress
- ✅ Drag & drop file upload
- ✅ File preview modal
- ✅ Error handling and validation

### Backend API
- ✅ RESTful API endpoints
- ✅ Error handling middleware
- ✅ JWT authentication middleware
- ✅ File upload handling with Multer
- ✅ MongoDB database integration
- ✅ Cloudinary integration

## 📋 Project Structure

```
CLOUD_PROJECT/
├── backend/                          # Node.js/Express backend
│   ├── config/
│   │   ├── database.js              # MongoDB connection
│   │   ├── cloudinary.js            # Cloudinary setup
│   │   └── multer.js                # File upload configuration
│   ├── controllers/
│   │   ├── authController.js        # Authentication logic
│   │   └── fileController.js        # File operations logic
│   ├── middleware/
│   │   ├── auth.js                  # JWT verification
│   │   └── errorHandler.js          # Error handling
│   ├── models/
│   │   ├── User.js                  # User schema
│   │   └── File.js                  # File metadata schema
│   ├── routes/
│   │   ├── auth.js                  # Auth endpoints
│   │   └── files.js                 # File endpoints
│   ├── .env.example                 # Environment template
│   ├── package.json                 # Backend dependencies
│   └── server.js                    # Express server
│
└── fullstack-project/                # React frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── UploadForm.js         # File upload component
    │   │   ├── FileList.js           # Files grid display
    │   │   ├── FilePreview.js        # Preview modal
    │   │   ├── ProtectedRoute.js     # Route protection
    │   │   └── NewUploadForm.js      # Main upload form
    │   ├── context/
    │   │   └── AuthContext.js        # Auth state management
    │   ├── pages/
    │   │   ├── Home.js               # Landing page
    │   │   ├── Login.js              # Login page
    │   │   ├── Register.js           # Registration page
    │   │   └── Dashboard.js          # Main dashboard
    │   ├── services/
    │   │   └── api.js                # API client
    │   ├── App.js                    # Main app component
    │   ├── index.js                  # React entry point
    │   ├── index.css                 # Global styles
    │   └── .env.example              # Environment template
    ├── package.json                  # Frontend dependencies
    └── tailwind.config.js            # Tailwind configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas cloud)
- Cloudinary account (free tier available)

### Installation Steps

#### 1. Clone or Download Project
```bash
cd CLOUD_PROJECT
```

#### 2. Backend Setup

```bash
cd backend

# Copy environment template and fill in values
cp .env.example .env

# Install dependencies
npm install

# Start the server
npm run dev  # For development with hot reload
npm start    # For production
```

**Backend .env Configuration:**
```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Database - MongoDB
# Option 1: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/file-upload

# Option 2: MongoDB Atlas (Cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/file-upload

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### 3. Frontend Setup

```bash
cd ../fullstack-project

# Copy environment template
cp .env.example .env

# Install dependencies
npm install

# Start React development server
npm start
```

**Frontend .env Configuration:**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=FileVault
REACT_APP_DEBUG=false
```

### 4. Services Setup

#### MongoDB Setup (Choose One)

**Option A: Local MongoDB**
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Use `mongodb://localhost:27017/file-upload` in .env

**Option B: MongoDB Atlas (Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/file-upload`
5. Use in backend .env

#### Cloudinary Setup

1. Go to https://cloudinary.com/
2. Sign up for free account
3. Dashboard → Settings → API Keys
4. Copy:
   - Cloud Name
   - API Key
   - API Secret
5. Add to backend .env

## 🔐 Environment Variables

### Backend Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment | development/production |
| `MONGODB_URI` | Database connection | mongodb://... |
| `JWT_SECRET` | JWT signing key | random_string |
| `CLOUDINARY_CLOUD_NAME` | Cloud storage name | my_cloud |
| `CLOUDINARY_API_KEY` | Cloud API key | 123456789 |
| `CLOUDINARY_API_SECRET` | Cloud API secret | secret_key |

### Frontend Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | http://localhost:5000/api |
| `REACT_APP_NAME` | App name | FileVault |
| `REACT_APP_DEBUG` | Debug mode | false |

## 📚 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user | Yes |

### File Management Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/files/upload` | Upload file | Yes |
| GET | `/api/files` | Get all files | Yes |
| GET | `/api/files/:fileId` | Get file details | Yes |
| DELETE | `/api/files/:fileId` | Delete file | Yes |
| PATCH | `/api/files/:fileId/favorite` | Toggle favorite | Yes |

## 🔑 User Workflow

1. **Register**: Create account with name, email, password
2. **Login**: Authenticate with email and password
3. **Dashboard**: View all uploaded files
4. **Upload**: Click "Upload New File" → Drag & drop or browse
5. **Manage**: Download, preview, delete, or favorite files
6. **Logout**: Securely log out

## 🛠️ Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: Database ODM
- **Cloudinary**: Cloud file storage
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Multer**: File upload handling
- **CORS**: Cross-origin requests

### Frontend
- **React**: UI framework
- **React Router**: Navigation
- **Axios**: HTTP client
- **Tailwind CSS**: Styling
- **Context API**: State management

## 📱 Usage Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Upload File
```bash
curl -X POST http://localhost:5000/api/files/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@/path/to/file.jpg" \
  -F "description=My Photo"
```

### Get Files
```bash
curl -X GET "http://localhost:5000/api/files?page=1&limit=10&fileType=image" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Check MongoDB service is running
- Verify MONGODB_URI in .env
- Ensure network access (for Atlas)

### Cloudinary Upload Fails
- Verify API credentials
- Check file size (max 100MB)
- Ensure allowed file type

### CORS Error
- Check FRONTEND_URL matches React app URL
- Verify backend CORS configuration
- Check Authorization header format

### Token Expired
- JWT tokens expire after 7 days
- User will be redirected to login
- Login again to get new token

## 📈 Performance Tips

1. **Image Optimization**: Cloudinary auto-optimizes images
2. **Pagination**: Files load 10 per page
3. **Caching**: Frontend caches authentication state
4. **Compression**: Multer handles file compression

## 🔒 Security Features

- ✅ JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ CORS configuration
- ✅ Environment variables for secrets
- ✅ Secure Cloudinary uploads
- ✅ Input validation
- ✅ Error handling

## 📝 Code Comments

All code includes detailed comments explaining:
- Function purpose
- Parameter descriptions
- Return values
- Usage examples
- Business logic

## 🤝 Contributing

Feel free to fork, modify, and extend this project for your needs.

## 📄 License

MIT License - Use freely for personal and commercial projects.

## 🆘 Support

For issues or questions:
1. Check troubleshooting section
2. Verify environment variables
3. Check API endpoints documentation
4. Review error messages in console

## 🎓 Learning Resources

- [MERN Stack Guide](https://www.mongodb.com/languages/mern-stack)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [Cloudinary Documentation](https://cloudinary.com/documentation)
- [JWT Authentication](https://jwt.io/)

---

**Created**: 2024
**Version**: 1.0.0
**Status**: Production Ready

Happy Coding! 🚀
