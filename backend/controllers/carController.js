import Car from "../models/Car.js";

export const getCars = async (req, res) => {
  try {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const search = req.query.search || "";

    const query = {
      name: {
        $regex: search,
        $options: "i",
      },
    };

    const totalCars = await Car.countDocuments(query);

    const cars = await Car.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      cars,
      totalPages: Math.ceil(totalCars / limit),
      currentPage: page,
      totalCars,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);

    res.status(201).json(car);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({
        message: "Car not found",
      });
    }

    res.status(200).json({
      message: "Car deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};