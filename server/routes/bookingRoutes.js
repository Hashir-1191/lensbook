const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// CREATE booking
// CREATE booking with availability check
router.post('/', async (req, res) => {
  try {
    const { service, eventDate } = req.body;

    // Check if already booked
    const existingBooking = await Booking.findOne({
      service,
      eventDate,
      status: { $ne: 'Cancelled' }
    });

    if (existingBooking) {
      return res.status(400).json({
        error: 'This service is already booked for the selected date'
      });
    }

    const booking = new Booking(req.body);
    const savedBooking = await booking.save();
    res.status(201).json(savedBooking);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// GET all bookings (admin use later)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().populate('service');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
