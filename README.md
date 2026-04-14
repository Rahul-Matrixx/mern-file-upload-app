# FileVault - MERN Stack File Upload & Management System

A complete production-ready full-stack application for secure cloud-based file uploads and management using MongoDB, Express, React, Node.js (MERN stack), integrated with Cloudinary for cloud storage.

## 🚀 Quick Start

### Automatic Setup (Windows)
```bash
setup.bat
```

### Automatic Setup (Mac/Linux)
```bash
bash setup.sh
```

### Manual Setup

**Backend:**
```bash
cd backend
cp .env.example .env          # Edit with your credentials
npm install
npm run dev                   # Starts on http://localhost:5000
```

**Frontend:**
```bash
cd fullstack-project
cp .env.example .env
npm install
npm start                     # Starts on http://localhost:3000
```

## ✨ Key Features

- 🔐 **Secure Authentication**: JWT-based user authentication
- ☁️ **Cloud Storage**: Upload files to Cloudinary
- 📁 **File Management**: Upload, download, delete, preview files
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- 📊 **Dashboard**: Manage all your files in one place
- 🔍 **Search & Filter**: Filter files by type
- ⭐ **Favorites**: Mark important files as favorites
- 🎬 **Preview**: Preview images and videos
- 📱 **Responsive**: Works on desktop, tablet, mobile

## 📚 Documentation

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup and configuration
- **[API_DOCS.md](API_DOCS.md)** - API endpoints and examples
- **Code Comments** - All code includes detailed explanations

## 🛠️ Tech Stack

**Backend**: Node.js, Express, MongoDB, Mongoose, JWT, Cloudinary
**Frontend**: React, React Router, Axios, Tailwind CSS

## 📋 Project Structure

```
CLOUD_PROJECT/
├── backend/                  # Node.js/Express backend
│   ├── config/              # Configuration files
│   ├── controllers/         # Business logic
│   ├── middleware/          # Auth & error handling
│   ├── models/              # Database schemas
│   ├── routes/              # API endpoints
│   └── server.js            # Express server
│
├── fullstack-project/        # React frontend
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── context/         # State management
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   └── App.js           # Main app
│   └── package.json
│
├── SETUP_GUIDE.md           # Detailed setup guide
├── setup.bat                # Windows setup script
└── setup.sh                 # Unix setup script
```

## 🔐 Environment Variables

**Backend** (.env):
```
MONGODB_URI=mongodb://localhost:27017/file-upload
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
PORT=5000
```

**Frontend** (.env):
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📝 Usage

1. **Register** - Create a new account
2. **Login** - Sign in with email/password
3. **Upload** - Drag & drop or browse files
4. **Manage** - View, download, delete files
5. **Preview** - Click to preview images/videos
6. **Filter** - Sort by file type

## 🧪 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Files
- `POST /api/files/upload` - Upload file
- `GET /api/files` - Get all files
- `GET /api/files/:id` - Get file details
- `DELETE /api/files/:id` - Delete file
- `PATCH /api/files/:id/favorite` - Toggle favorite

## 🐛 Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check MONGODB_URI in .env

**Cloudinary Upload Fails**
- Verify API credentials
- Check file size limits

**CORS Error**
- Ensure frontend URL matches CORS config
- Check Authorization header format

**Port Already in Use**
- Change PORT in backend .env
- Update REACT_APP_API_URL if needed

## 📈 Deployment

### Backend (Heroku/Railway/Render)
1. Add environment variables
2. Set `npm start` as start command
3. Deploy

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy build folder
3. Set `REACT_APP_API_URL` to production backend URL

## 🔒 Security Features

✅ JWT authentication
✅ Password hashing (bcryptjs)
✅ Protected routes
✅ CORS configuration
✅ Environment variables for secrets
✅ Secure file uploads
✅ Input validation
✅ Error handling

## 📚 Learning Resources

- [MERN Stack Tutorial](https://www.mongodb.com/languages/mern-stack)
- [Express.js Guide](https://expressjs.com/)
- [React Docs](https://react.dev/)
- [Cloudinary Upload API](https://cloudinary.com/documentation/upload_api)

## 📄 License

MIT License - Free for personal and commercial use

## 🤝 Contributing

Feel free to fork and modify for your needs!

## ✉️ Support

For questions or issues:
1. Check SETUP_GUIDE.md
2. Review code comments
3. Check browser console for errors
4. Verify environment variables

---

**Version**: 1.0.0  
**Status**: Production Ready  
**Last Updated**: 2024

Built with ❤️ for the MERN community

5. The frontend then sends a POST request to the API Gateway endpoint (`/file`) using Axios, passing the input text and the S3 file URL in the request body.

   - The API Gateway route is configured to trigger the `saveToDynamoDBLambda` function.

6. The `saveToDynamoDBLambda` function is invoked, which performs the following tasks:

   - It receives the input text and S3 file URL from the API Gateway request.
   - It saves the input text and S3 file URL as a new item in the DynamoDB table using the AWS SDK.
   - Upon successful save, it returns a response indicating the success status.

7. The DynamoDB table is configured with a DynamoDB Stream, which captures any new item insertions.

8. The `handleDynamoDBEventLambda` function is triggered whenever a new item is inserted into the DynamoDB table. It performs the following tasks:

   - It receives the DynamoDB Stream event containing the new item's details.
   - It extracts the input data (input text and S3 file URL) from the event.
   - It sends a command to start the EC2 instance using the AWS SDK.

9. The EC2 instance starts up and executes the `process_file.sh` script, which performs the following tasks:

   - It retrieves the input data (input text and S3 file URL) from the DynamoDB table.
   - It downloads the input file from the S3 bucket using the AWS CLI.
   - It appends the input text to the downloaded file and saves it as the output file.
   - It uploads the output file back to the S3 bucket.
   - It updates the corresponding item in the DynamoDB table with the output file path.

10. The processed file is now available in the S3 bucket, and the DynamoDB table is updated with the output file path.

This entire process, from the frontend file upload and form submission to the backend processing and storage, is handled by the integrated AWS services. The API Gateway acts as the entry point for the frontend requests, triggering the appropriate Lambda functions. The Lambda functions interact with S3 for file storage, DynamoDB for data persistence, and EC2 for file processing. The DynamoDB Stream enables real-time triggering of the `handleDynamoDBEventLambda` function whenever new data is inserted.

This project isn't meant for any practical use and is more of a personal project in practicing different techniques. Nonetheless, it tries to imitate the practice of utilizing AWS services and the AWS CDK for infrastructure provisioning, with the goal of providing a scalable and efficient solution for file uploads, data storage, and file processing.

## Technology Stack

- Frontend:
  - React
  - Axios
  - Tailwind CSS
- Backend:
  - AWS CDK: Infrastructure as Code (IaC) framework for defining and provisioning AWS resources
  - AWS Lambda: Serverless compute service for running code without managing servers
  - Amazon S3: Object storage service for storing files
  - Amazon DynamoDB: NoSQL database service for storing application data
  - Amazon EC2: Virtual server instances for running scripts and processing files
  - Amazon API Gateway: Fully managed service for creating, publishing, and securing APIs

## Project Structure

- `fullstack-project/`: Contains the frontend React application code

  - `src/components/UploadForm.js`: React component for the file upload form
  - `package.json`: Frontend dependencies and scripts

- `infrastructure/`: Contains the AWS CDK infrastructure code
  - `bin/app.ts`: Entry point of the CDK application
  - `lib/`: Contains the stack definitions for the infrastructure
    - `api-gateway-stack.ts`: Defines the API Gateway stack
    - `dynamodb-stack.ts`: Defines the DynamoDB table stack
    - `ec2-stack.ts`: Defines the EC2 instance stack
    - `lambda-stack.ts`: Defines the Lambda function stack
    - `s3-stack.ts`: Defines the S3 bucket stack
  - `scripts/process_file.sh`: Shell script for processing files on the EC2 instance
  - `package.json`: Backend dependencies and scripts

## Prerequisites

- AWS account with appropriate permissions
- AWS CLI installed and configured with your AWS credentials
- Node.js and npm installed
- AWS CDK Toolkit installed globally (`npm install -g aws-cdk`)

## Getting Started

1. Clone the repository:

   ```
   git clone https://github.com/yunchae-kim/Fullstack-AWS-Project.git
   ```

2. Navigate to the frontend directory:

   ```
   cd fullstack-project
   ```

3. Install frontend dependencies:

   ```
   npm install
   ```

4. Navigate to the infrastructure directory:

   ```
   cd ../infrastructure
   ```

5. Install backend dependencies:

   ```
   npm install
   ```

6. Bootstrap the AWS environment (if not already done):

   ```
   cdk bootstrap
   ```

7. Deploy the infrastructure:

   ```
   cdk deploy --all
   ```

8. Once the deployment is complete, you will see the output values, including the API Gateway endpoint URL.

9. Update the `baseURL` in `fullstack-project/src/components/UploadForm.js` with the API Gateway endpoint URL.

10. Start the frontend development server:

    ```
    cd ../fullstack-project
    npm start
    ```

11. Open your browser and navigate to `http://localhost:3000` to access the application.

## Testing the Application

To test the end-to-end flow of the application, follow these steps:

1. Fill out the form in the web application with the desired input text and select a file to upload.

2. Submit the form.

3. Check the AWS Management Console:

   - Navigate to the DynamoDB table and verify that a new item has been created with the input data.
   - Navigate to the S3 bucket and verify that the input file has been uploaded.

4. Wait for a few moments to allow the EC2 instance to process the file.

5. Check the AWS Management Console again:

   - Navigate to the DynamoDB table and verify that the item has been updated with the output file path.
   - Navigate to the S3 bucket and verify that the output file has been uploaded.

6. Optionally, you can SSH into the EC2 instance to check the logs and verify the script execution.

## Cleanup

To delete the deployed infrastructure and avoid incurring costs, run:

```
cd infrastructure
cdk destroy --all
```

Please note that this command will permanently delete all the resources created by this stack.

For more information about the AWS CDK, refer to the [official documentation](https://docs.aws.amazon.com/cdk/latest/guide/home.html).
