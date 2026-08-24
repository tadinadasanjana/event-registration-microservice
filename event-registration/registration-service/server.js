const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Store registrations
let registrations = [];

// Register a participant
app.post("/register", (req, res) => {

    const { name, email, phone, event, date } = req.body;

    // Check if all details are provided
    if (!name || !email || !phone || !event || !date) {
        return res.status(400).json({
            message: "Please fill all the fields"
        });
    }

    // Create registration
    const registration = {
        id: registrations.length + 1,
        name: name,
        email: email,
        phone: phone,
        event: event,
        date: date
    };

    // Save registration
    registrations.push(registration);

    console.log("New Registration:");
    console.log(registration);

    res.status(201).json({
        message: "Registration successful!",
        registration: registration
    });
});

// Get all registrations
app.get("/registrations", (req, res) => {

    res.json(registrations);

});

// Home route
app.get("/", (req, res) => {

    res.send("Registration Service is running");

});

// Start server
app.listen(PORT, () => {

    console.log(
        `Registration Service running at http://localhost:${PORT}`
    );

});