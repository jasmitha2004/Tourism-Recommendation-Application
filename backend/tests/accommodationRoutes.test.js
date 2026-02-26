const request = require("supertest");
const express = require("express");
const accommodationsRoutes = require("../routes/accommodationRoutes");
const db = require("../database");

// Initialize Express App
const app = express();
app.use(express.json());
app.use("/api", accommodationsRoutes);

// Mock Database Query
jest.mock("../database", () => ({
    query: jest.fn(),
}));

describe("Accommodation Routes API Tests", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test("Fetch accommodations - Success", async () => {
        const mockData = [
            { id: 1, name: "Hotel Paradise", place_id: "123" },
            { id: 2, name: "Beach Resort", place_id: "123" }
        ];

        db.query.mockImplementation((query, values, callback) => {
            callback(null, mockData);
        });

        const res = await request(app).get("/api/accommodations/123");

        expect(res.status).toBe(200);
        expect(res.body).toEqual(mockData);
    });

    test("Fetch accommodations - Database Error", async () => {
        db.query.mockImplementation((query, values, callback) => {
            callback(new Error("Database error"), null);
        });

        const res = await request(app).get("/api/accommodations/123");

        expect(res.status).toBe(500);
        expect(res.body).toEqual({ error: "Database error" });
    });

    test("Fetch accommodations - No Results", async () => {
        db.query.mockImplementation((query, values, callback) => {
            callback(null, []);
        });

        const res = await request(app).get("/api/accommodations/456");

        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });
});
