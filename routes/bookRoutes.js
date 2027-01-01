const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

router.post('/', bookingController.createBooking);
router.get('/all', bookingController.getAllBookings);
router.get('/mybookings/:userId', bookingController.getMyBookings);
router.put('/:id/status', bookingController.updateBookingStatus);
router.patch('/:id/status', bookingController.updateBookingStatus);
router.delete('/:id', bookingController.deleteBooking);

module.exports = router;