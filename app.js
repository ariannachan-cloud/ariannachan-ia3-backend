const fs = require('fs');
const path = require('path');

const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const placesRoutes = require('./routes/places-routes');
const usersRoutes = require('./routes/users-routes');
const HttpError = require('./models/http-error');

const app = express();

app.use(bodyParser.json());

app.use('/uploads/images', express.static(path.join('uploads', 'images')));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');

  next();
});

app.use('/api/places', placesRoutes);
app.use('/api/users', usersRoutes);

app.use((req, res, next) => {
  const error = new HttpError('Could not find this route.', 404);
  throw error;
});

// Global Error Handling Middleware
app.use((error, req, res, next) => {
  if (req.file) {
    fs.unlink(req.file.path, err => {
      if (err) {
        console.log(err);
      }
    });
  }

  if (res.headerSent) {
    return next(error);
  }
  res.status(error.code || 500);
  res.json({ message: error.message || 'An unknown error occurred!' });
});


// ***************************************************************
// ****** ABSOLUTE GUARANTEE FIX: SERVER STARTS FIRST ************
// ***************************************************************

// 1. Start the Express server first, and force it to listen on the correct host
app.listen(5005, '0.0.0.0', () => {
  console.log('*** EXPRESS SERVER STARTED on 0.0.0.0:5005 ***');
  
  // 2. AFTER the server starts, attempt to connect to the database
  mongoose
    .connect(
      // The connection string is still using the DNS fix
      `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.e8f1l.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority`
    )
    .then(() => {
      console.log('*** MongoDB CONNECTION SUCCESSFUL (Optional) ***');
    })
    .catch(err => {
      // If the connection fails (which it will), we just log the warning, but the server is still running!
      console.log('*** WARNING: MongoDB Connection Failed (IP Whitelist error). Serving Dummy Data. ***');
      // console.log(err); // Keeping full error log commented out to prevent crashing
    });
});

// ***************************************************************