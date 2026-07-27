const Booking = require('../models/Booking');

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { visitDate, visitTime, address, clothProvided, notes } = req.body;

    const booking = new Booking({
        user: req.user._id,
        visitDate,
        visitTime,
        address,
        clothProvided,
        notes
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
};

// @desc    Get user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id });
    res.json(bookings);
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
    const bookings = await Booking.find({}).populate('user', 'id name phone');
    res.json(bookings);
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
        booking.status = req.body.status || booking.status;
        booking.measurements = req.body.measurements || booking.measurements;

        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } else {
        res.status(404).json({ message: 'Booking not found' });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getBookings,
    updateBookingStatus
};
