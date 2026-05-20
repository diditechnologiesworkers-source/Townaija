const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const tripController = require('../controllers/tripController');
const adminController = require('../controllers/adminController');

// Auth
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Trips
router.post('/trips/request', tripController.requestTrip);
router.post('/trips/accept', tripController.acceptTrip);

// Admin
router.get('/admin/stats', adminController.getStats);
router.get('/admin/drivers', adminController.getDrivers);

module.exports = router;
