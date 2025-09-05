const express = require("express");
const app = express();
const port = 3001;

const data = {
  cars: [
    {
      id: 1,
      make: "Toyota",
      mode: "Camry",
      year: "2023",
      color: "Silver",
      quantity: "15",
      dealer: "Toyota of Glendale",
    },
    {
      id: 2,
      make: "Honda",
      mode: "Civic",
      year: "2024",
      color: "Black",
      quantity: "20",
      dealer: "Honda Downtown",
    },
    {
      id: 3,
      make: "Ford",
      mode: "F-150",
      year: "2023",
      color: "White",
      quantity: "10",
      dealer: "Ford Of North Hollywood",
    },
    {
      id: 4,
      make: "Chevrolet",
      mode: "Tahoe",
      year: "2024",
      color: "Red",
      quantity: "8",
      dealer: "Chevy Malibu",
    },
    {
      id: 5,
      make: "Nissan",
      mode: "Rogue",
      year: "2023",
      color: "Blue",
      quantity: "12",
      dealer: "Nissan of Burbank",
    },
    {
      id: 6,
      make: "BMW",
      mode: "X5",
      year: "2024",
      color: "Gray",
      quantity: "5",
      dealer: "BMW of Enciento",
    },
    {
      id: 7,
      make: "Mercedes-Benz",
      mode: "C-Class",
      year: "2023",
      color: "Black",
      quantity: "7",
      dealer: "MB of Bev Hills",
    },
    {
      id: 8,
      make: "Hyundai",
      mode: "Elantra",
      year: "2024",
      color: "White",
      quantity: "18",
      dealer: "Hyundai of A",
    },
  ],
};

app.get("/api/developer", (req, res) => {
  res.json({ developer: "Your Full Name Here" });
});

app.get("/api/cars", (req, res) => {
  res.json({ cars });
});

app.get("/api/cars/latest", (req, res) => {
  const car = cars.filter((car) => car.year === "2024");
  res.json({ cars: latestCars });
});

app.get("/api/cars/:id");
