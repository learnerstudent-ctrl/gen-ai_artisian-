#!/bin/bash

echo "🚀 Starting automated deployment to Netlify..."

# Check if Netlify CLI is installed
if ! command -v netlify &> /dev/null; then
    echo "📦 Installing Netlify CLI..."
    npm install -g netlify-cli
fi

# Login to Netlify (you'll need to authenticate once)
echo "🔐 Please authenticate with Netlify..."
netlify login

# Deploy to production
echo "📤 Deploying to Netlify..."
netlify deploy --prod --dir=react-app/build

echo "✅ Deployment complete!"
echo "🌐 Your site will be available at the URL shown above"