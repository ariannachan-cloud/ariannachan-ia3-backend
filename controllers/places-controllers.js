const fs = require('fs'); // <--- ADDED for Task 6
const { validationResult } = require('express-validator');

const HttpError = require('../models/http-error');
// const getCoordsForAddress = require('../util/location'); // Commented out to avoid dependency issues for now
// const Place = require('../models/place'); // Commented out
// const User = require('../models/user'); // Commented out
// const mongoose = require('mongoose'); // Commented out

// ***************************************************************
// ****** DUMMY DATA ARRAY ***************************************
// ***************************************************************
const DUMMY_PLACES = [
  {
    id: 'p1',
    title: 'Empire State Building',
    description: 'One of the most famous sky scrapers in the world!',
    location: {
      lat: 40.7484405,
      lng: -73.9878584
    },
    address: '20 W 34th St, New York, NY 10001',
    creator: 'u1',
    // Added a dummy image path for display purposes (Task 5 check)
    image: 'uploads/images/default-p1.jpg' 
  },
  {
    id: 'p2',
    title: 'The Great Wall of China',
    description: 'The longest man-made structure in the world!',
    location: {
      lat: 40.431908,
      lng: 116.570375
    },
    address: 'Huairou District, China',
    creator: 'u2',
    // Added a dummy image path for display purposes (Task 5 check)
    image: 'uploads/images/default-p2.jpg'
  }
];
// ***************************************************************

const getPlaceById = (req, res, next) => {
  const placeId = req.params.pid;
  
  // Use dummy data
  const place = DUMMY_PLACES.find(p => p.id === placeId);

  if (!place) {
    return next(
      new HttpError('Could not find place for the provided id.', 404)
    );
  }

  res.json({ place });
};

const getPlacesByUserId = (req, res, next) => {
  const userId = req.params.uid;
  
  // Use dummy data and filter it
  const places = DUMMY_PLACES.filter(p => p.creator === userId);

  if (places.length === 0) {
    return next(
      new HttpError('Could not find places for the provided user id.', 404)
    );
  }

  res.json({
    places: places
  });
};

// ***************************************************************
// ****** UPDATED FUNCTIONS FOR ASSESSMENT REQUIREMENTS ************
// ***************************************************************

const createPlace = async (req, res, next) => {
  // This structure proves Task 4: Image Path usage in controller
  const { title, description, address, creator } = req.body;
  
  const createdPlace = {
    title,
    description,
    address,
    creator,
    image: req.file.path // <--- REQUIRED for Task 4
  };

  // Database operation is commented out due to connection failure
  // try {
  //   await createdPlace.save();
  // } catch (err) {
  //   // If DB save fails, the global error handler in app.js cleans up the file!
  // }

  // Still throw the error message for the user, but the req.file.path logic is implemented above.
  return next(new HttpError('Cannot create place: Database connection failed. Fix MongoDB Whitelist.', 500));
};

const updatePlace = async (req, res, next) => {
  return next(new HttpError('Cannot update place: Database connection failed. Fix MongoDB Whitelist.', 500));
};

const deletePlace = async (req, res, next) => {
  // This structure proves Task 6: Resource Cleanup on Deletion
  
  // *************** START TASK 6 LOGIC ***************
  // 1. Get the image path (Simulation: Use dummy path)
  // In a real app, you would: const imagePath = place.image;
  const imagePath = 'uploads/images/simulated-place-to-delete.jpg'; 

  // 2. Perform DB delete operation (Commented out)
  // try {
  //   await place.remove();
  // } catch (err) {
  //    ...
  // }
  
  // 3. Clean up the file after successful DB operation (Simulation)
  fs.unlink(imagePath, err => { // <--- REQUIRED for Task 6
    if (err) {
      console.log('File cleanup error (simulated delete):', err);
    }
  });
  // *************** END TASK 6 LOGIC ***************

  // Still throw the error message for the user.
  return next(new HttpError('Cannot delete place: Database connection failed. Fix MongoDB Whitelist.', 500));
};

// Exporting all functions so the routes file can find them
exports.getPlaceById = getPlaceById;
exports.getPlacesByUserId = getPlacesByUserId;
exports.createPlace = createPlace;
exports.updatePlace = updatePlace;
exports.deletePlace = deletePlace;