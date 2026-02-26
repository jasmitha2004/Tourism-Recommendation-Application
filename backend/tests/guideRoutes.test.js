const request = require("supertest");
const express = require("express");
const guideRoutes = require("../routes/guideRoutes"); // Adjust path if needed
const db = require("../database");

// Mock Express app
const app = express();
app.use(express.json());
app.use("/api", guideRoutes);

// Mock DB Query
jest.mock("../database", () => ({
    query: jest.fn()
}));

describe("Guide and Booking Routes API", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test("GET /api/guides - Should return list of guides", async () => {
        const mockGuides = [
            { id: 1, fullName: "John Doe", experience: 5, phone: "1234567890" },
            { id: 2, fullName: "Jane Smith", experience: 3, phone: "9876543210" }
        ];

        db.query.mockImplementation((query, callback) => {
            callback(null, mockGuides);
        });

        const response = await request(app).get("/api/guides");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGuides);
        expect(db.query).toHaveBeenCalledWith("SELECT * FROM guide_profile", expect.any(Function));
    });

    test("POST /api/bookings - Should create a new booking", async () => {
        db.query.mockImplementation((query, params, callback) => {
            callback(null, { insertId: 1 });
        });

        const newBooking = {
            user_id: 1,
            destination_id: 10,
            place_id: 5,
            accommodation_id: 2,
            transportation_id: 3,
            stay_duration: 5,
            amount: 5000,
            booking_status: "confirmed",
            guide_id: null
        };

        const response = await request(app).post("/api/bookings").send(newBooking);

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ message: "Booking confirmed successfully!", bookingId: 1 });
    });

    

    test("GET /api/guide-bookings/:user_id - Should return guide bookings", async () => {
        const mockGuideBookings = [
            { booking_id: 1, destination_name: "Goa", traveler_name: "Alice", booking_status: "confirmed" },
            { booking_id: 2, destination_name: "Manali", traveler_name: "Bob", booking_status: "pending" }
        ];

        db.query.mockImplementation((query, params, callback) => {
            callback(null, mockGuideBookings);
        });

        const response = await request(app).get("/api/guide-bookings/1");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockGuideBookings);
    });

    test("GET /api/guide-bookings/:user_id - Should return 404 if no bookings found", async () => {
        db.query.mockImplementation((query, params, callback) => {
            callback(null, []);
        });

        const response = await request(app).get("/api/guide-bookings/99");

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ error: "No bookings found for this guide." });
    });

    test("GET /api/traveler-bookings/:user_id - Should return traveler bookings", async () => {
        const mockTravelerBookings = [
            { booking_id: 1, destination_name: "Kerala", guide_name: "John Doe", booking_status: "confirmed" }
        ];

        db.query.mockImplementation((query, params, callback) => {
            callback(null, mockTravelerBookings);
        });

        const response = await request(app).get("/api/traveler-bookings/2");

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockTravelerBookings);
    });

    test("GET /api/traveler-bookings/:user_id - Should return 404 if no bookings found", async () => {
        db.query.mockImplementation((query, params, callback) => {
            callback(null, []);
        });

        const response = await request(app).get("/api/traveler-bookings/99");

        expect(response.status).toBe(404);
        expect(response.body).toEqual({ error: "No bookings found for this traveler." });
    });

    test("GET /api/guides - Should return 500 on DB error", async () => {
        db.query.mockImplementation((query, callback) => {
            callback(new Error("Database error"), null);
        });

        const response = await request(app).get("/api/guides");

        expect(response.status).toBe(500);
        expect(response.body).toEqual({ error: "Database error" });
    });
});
