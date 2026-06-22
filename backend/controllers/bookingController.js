import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
export const createBooking = async (req, res) => {
  try {
    const { customerName, email, carId, bookingDate } = req.body;

    const existingBooking = await Booking.findOne({
      carId,
      bookingDate,
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Car already booked for this date",
      });
    }

    const booking = await Booking.create({
      customerName,
      email,
      carId,
      bookingDate,
    });

    res.status(201).json(booking);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getBookings = async (req, res) => {
  try {
const bookings = await Booking
  .find()
  .populate("carId");

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};