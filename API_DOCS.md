# API Documentation - FileVault

Complete API reference for the FileVault MERN Stack application.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Register User

Create a new user account.

**Endpoint:** `POST /auth/register`  
**Authentication:** None (Public)

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response (201 - Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

**Validation Rules:**
- Name: minimum 2 characters
- Email: valid email format
- Password: minimum 6 characters
- Confirm Password: must match password

---

### 2. Login User

Authenticate user and receive JWT token.

**Endpoint:** `POST /auth/login`  
**Authentication:** None (Public)

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 - OK):**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**Notes:**
- Token is valid for 7 days
- Store token in localStorage
- Token expires after 7 days

---

### 3. Get Current User

Retrieve authenticated user's profile information.

**Endpoint:** `GET /auth/me`  
**Authentication:** Required (JWT Token)

**Request Headers:**
```
Authorization: Bearer <token>
```

**Response (200 - OK):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "profilePicture": "https://example.com/avatar.jpg"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid token. Please login again."
}
```

---

## File Management Endpoints

### 4. Upload File

Upload a file to Cloudinary and save metadata to MongoDB.

**Endpoint:** `POST /files/upload`  
**Authentication:** Required (JWT Token)  
**Content-Type:** `multipart/form-data`

**Request:**
```
POST /api/files/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: (binary file data)
description: "My photo from vacation"
```

**Response (201 - Created):**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "file": {
    "id": "507f1f77bcf86cd799439012",
    "originalName": "photo.jpg",
    "fileUrl": "https://res.cloudinary.com/xyz/image/upload/v123/file.jpg",
    "fileSize": 2048576,
    "fileType": "image",
    "uploadedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "File size exceeds the limit"
}
```

**Upload Limits:**
- Max file size: 100MB
- Allowed file types: Images, Videos, Documents, Audio
- One file per request

**Supported File Types:**
```
Images:    jpg, jpeg, png, gif, webp
Videos:    mp4, webm, quicktime
Audio:     mp3, wav
Documents: pdf, word, excel
```

---

### 5. Get All Files

Retrieve all files uploaded by the current user with pagination.

**Endpoint:** `GET /files`  
**Authentication:** Required (JWT Token)

**Query Parameters:**
```
?page=1&limit=10&fileType=all
```

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 10 | Items per page |
| fileType | string | all | Filter by type: all, image, video, document, audio |

**Response (200 - OK):**
```json
{
  "success": true,
  "files": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": "507f1f77bcf86cd799439011",
      "originalName": "photo.jpg",
      "cloudinaryPublicId": "xyz123",
      "fileUrl": "https://res.cloudinary.com/xyz/image/upload/v123/file.jpg",
      "fileSize": 2048576,
      "mimeType": "image/jpeg",
      "fileType": "image",
      "description": "My vacation photo",
      "uploadedAt": "2024-01-15T10:30:00Z",
      "isFavorite": true
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

**Examples:**

Get first page of images:
```
GET /api/files?page=1&limit=10&fileType=image
```

Get second page of all files:
```
GET /api/files?page=2&limit=10&fileType=all
```

---

### 6. Get Single File

Retrieve specific file details.

**Endpoint:** `GET /files/:fileId`  
**Authentication:** Required (JWT Token)

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| fileId | string | MongoDB file ID |

**Response (200 - OK):**
```json
{
  "success": true,
  "file": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "originalName": "photo.jpg",
    "fileUrl": "https://res.cloudinary.com/xyz/image/upload/v123/file.jpg",
    "fileSize": 2048576,
    "mimeType": "image/jpeg",
    "fileType": "image",
    "metadata": {
      "width": 1920,
      "height": 1080
    },
    "description": "Vacation photo",
    "uploadedAt": "2024-01-15T10:30:00Z",
    "isFavorite": false
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "File not found"
}
```

---

### 7. Delete File

Delete a file from Cloudinary and MongoDB.

**Endpoint:** `DELETE /files/:fileId`  
**Authentication:** Required (JWT Token)

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| fileId | string | MongoDB file ID |

**Response (200 - OK):**
```json
{
  "success": true,
  "message": "File deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "File not found"
}
```

---

### 8. Toggle File Favorite

Mark or unmark a file as favorite.

**Endpoint:** `PATCH /files/:fileId/favorite`  
**Authentication:** Required (JWT Token)

**URL Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| fileId | string | MongoDB file ID |

**Response (200 - OK):**
```json
{
  "success": true,
  "message": "Added to favorites",
  "file": {
    "_id": "507f1f77bcf86cd799439012",
    "isFavorite": true
  }
}
```

**Note:** Calling again toggles the favorite status to false.

---

## Error Handling

### Common Error Responses

**401 - Unauthorized**
```json
{
  "success": false,
  "message": "Invalid token. Please login again."
}
```

**400 - Bad Request**
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

**404 - Not Found**
```json
{
  "success": false,
  "message": "File not found"
}
```

**500 - Server Error**
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Rate Limiting

Currently no rate limiting is enforced. Production deployment should implement:
- 100 requests per minute for unauthenticated endpoints
- 1000 requests per minute for authenticated endpoints

---

## CORS Headers

All responses include CORS headers:
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

## Code Examples

### JavaScript / Fetch API

**Register User**
```javascript
const response = await fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    confirmPassword: 'password123'
  })
});
const data = await response.json();
localStorage.setItem('token', data.token);
```

**Upload File**
```javascript
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('description', 'My file');

const response = await fetch('http://localhost:5000/api/files/upload', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${token}` },
  body: formData
});
const data = await response.json();
```

**Get All Files**
```javascript
const response = await fetch(
  'http://localhost:5000/api/files?page=1&limit=10&fileType=image',
  {
    headers: { 'Authorization': `Bearer ${token}` }
  }
);
const data = await response.json();
```

### cURL

**Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Upload File**
```bash
curl -X POST http://localhost:5000/api/files/upload \
  -H "Authorization: Bearer <token>" \
  -F "file=@/path/to/file.jpg" \
  -F "description=My Photo"
```

**Delete File**
```bash
curl -X DELETE http://localhost:5000/api/files/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer <token>"
```

---

## Pagination

Files are paginated with the following defaults:
- Page: 1
- Limit: 10 items per page
- Maximum limit: 100

**Pagination Response:**
```json
{
  "pagination": {
    "total": 45,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal server error |

---

## Best Practices

1. **Always include Authorization header** for protected endpoints
2. **Store token securely** in localStorage or secure cookie
3. **Validate file types** before upload on client side
4. **Handle errors** gracefully in your frontend
5. **Refresh token** if expired (7 days)
6. **Use HTTPS** in production

---

## Testing

### Test User Credentials

After registration, you can use these test accounts:
- Email: `test@example.com`
- Password: `password123`

### Test File Upload

You can upload these file types:
- `.jpg`, `.png`, `.gif` - Images
- `.mp4`, `.webm` - Videos
- `.pdf`, `.docx`, `.xlsx` - Documents
- `.mp3`, `.wav` - Audio

---

**Last Updated**: 2024  
**API Version**: 1.0.0  
**Status**: Production Ready
