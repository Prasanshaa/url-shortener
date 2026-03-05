# URL Shortener API

A simple URL Shortener built with Node.js, Express, and MongoDB.

## Features
- Shorten long URLs
- Redirect to original URL
- Track click analytics
- REST API

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## API Endpoints

### Create Short URL
POST /api/url/shorten

Body:
{
 "originalUrl": "https://google.com"
}

### Redirect
GET /:shortCode

### Analytics
GET /api/url/stats/:shortCode

## Run Project

npm install  
npm run dev
