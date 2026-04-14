#!/bin/bash
# Quick Setup Script for FileVault - MERN Stack Application
# This script installs dependencies for both backend and frontend
# Run: bash setup.sh

echo "=========================================="
echo "  FileVault - MERN Setup Script"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js is installed: $(node --version)"
echo ""

# Backend Setup
echo "Installing Backend Dependencies..."
echo ""
cd backend
echo "BACKEND: $(pwd)"

if [ -f .env ]; then
    echo "✓ Backend .env found"
else
    echo "! Creating .env from template..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✓ Created backend .env - Please edit with your credentials"
    fi
fi

npm install
if [ $? -ne 0 ]; then
    echo "✗ Backend npm install failed!"
    exit 1
fi

echo "✓ Backend dependencies installed"
echo ""

# Frontend Setup
cd ../fullstack-project
echo "FRONTEND: $(pwd)"
echo ""
echo "Installing Frontend Dependencies..."
echo ""

if [ -f .env ]; then
    echo "✓ Frontend .env found"
else
    echo "! Creating .env from template..."
    if [ -f .env.example ]; then
        cp .env.example .env
        echo "✓ Created frontend .env"
    fi
fi

npm install
if [ $? -ne 0 ]; then
    echo "✗ Frontend npm install failed!"
    exit 1
fi

echo "✓ Frontend dependencies installed"
echo ""

# Final message
echo "=========================================="
echo "  Setup Complete!"
echo "=========================================="
echo ""
echo "Next Steps:"
echo "1. Edit backend/.env with your credentials:"
echo "   - MONGODB_URI (MongoDB connection)"
echo "   - CLOUDINARY credentials"
echo "   - JWT_SECRET"
echo ""
echo "2. Start MongoDB (if using local)"
echo ""
echo "3. Start Backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "4. In another terminal, Start Frontend:"
echo "   cd fullstack-project"
echo "   npm start"
echo ""
echo "5. Open browser at http://localhost:3000"
echo ""
echo "For detailed setup instructions, see SETUP_GUIDE.md"
echo ""
