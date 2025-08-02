#!/bin/bash

echo "🚀 Starting build and deployment of personal portfolio website..."

# Check if necessary tools are installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm not found, please install Node.js first"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build project
echo "🔨 Building project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🎉 Deployment options:"
    echo "1. Local preview: npm start"
    echo "2. Vercel deployment: npx vercel"
    echo "3. Netlify deployment: npx netlify deploy"
    echo ""
    echo "🌐 Local preview URL: http://localhost:3000"
else
    echo "❌ Build failed, please check error messages"
    exit 1
fi 