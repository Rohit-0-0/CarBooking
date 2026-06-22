import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import carRoutes from "./routes/carRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import Car from "./models/Car.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/cars", carRoutes);

app.use("/bookings", bookingRoutes);
app.get("/seed", async (req, res) => {

  await Car.deleteMany();

  await Car.insertMany([
    {
      name: "XUV700",
      brand: "Mahindra",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
      pricePerDay: 2500,
      available: true,
    },
    {
      name: "Creta",
      brand: "Hyundai",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
      pricePerDay: 2200,
      available: true,
    },
    {
      name: "Fortuner",
      brand: "Toyota",
      image:
        "https://images.unsplash.com/photo-1502877338535-766e1452684a",
      pricePerDay: 4000,
      available: true,
    },
  ]);

  res.send("Seeded");
});

connectDB();

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});