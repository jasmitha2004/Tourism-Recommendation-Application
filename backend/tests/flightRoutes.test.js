const request = require("supertest");
const express = require("express");
const flightRoutes = require("../routes/flightRoutes"); // Adjust path if needed
const db = require("../database");

// Mock Express app
const app = express();
app.use(express.json());
app.use("/api", flightRoutes);

// Mock DB Query
jest.mock("../database", () => ({
    query: jest.fn()
}));

describe("Flight Routes API", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test("GET /api/flights/:place_id - Should return flight details", async () => {
        const mockFlights = [
            { id: 1, place_id: "123", flight_name: "Air India", price: 5000 },
            { id: 2, place_id: "123", flight_name: "Indigo", price: 4500 }
        ];

        db.query.mockImplementation((query, params, callback) => {
            callback(null, mockFlights);
        });

        const response = await request(app).get("/api/flights/123");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockFlights);
        expect(db.query).toHaveBeenCalledWith(
            "SELECT * FROM flights WHERE place_id = ?",
            ["123"],
            expect.any(Function)
        );
    });

    test("GET /api/flights/:place_id - Should return 500 on DB error", async () => {
        db.query.mockImplementation((query, params, callback) => {
            callback(new Error("Database error"), null);
        });

        const response = await request(app).get("/api/flights/123");

        expect(response.status).toBe(500);
        expect(response.body).toEqual({ error: "Database error" });
    });
});
