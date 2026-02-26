const request = require("supertest");
const express = require("express");
const destinationRoutes = require("../routes/destinationsRoutes");

// Setup Express App
const app = express();
app.use(express.json());
app.use("/api", destinationRoutes);

// Mock the database module
jest.mock("../database", () => ({
    query: jest.fn(),
}));

const db = require("../database");

describe("Destination Routes", () => {
    afterEach(() => {
        jest.clearAllMocks(); // Reset mocks after each test
    });

    it("should fetch all destinations", async () => {
        db.query.mockImplementationOnce((sql, callback) => {
            callback(null, [{ destination_id: 1, name: "Varkala" }]);
        });

        const response = await request(app).get("/api/destinations");

        expect(response.status).toBe(200);
        expect(response.body).toEqual([{ destination_id: 1, name: "Varkala" }]);
    });

    it("should fetch a destination by ID", async () => {
        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(null, [{ destination_id: 1, name: "Varkala" }]);
        });

        const response = await request(app).get("/api/destinations/1");

        expect(response.status).toBe(200);
        expect(response.body).toEqual({ destination_id: 1, name: "Varkala" });
    });

    it("should return 404 if destination not found", async () => {
        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(null, []);
        });

        const response = await request(app).get("/api/destinations/999");

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Destination not found");
    });

    it("should return 500 if there is a database error", async () => {
        db.query.mockImplementationOnce((sql, callback) => {
            callback(new Error("Database error"), null);
        });

        const response = await request(app).get("/api/destinations");

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Database error");
    });
});
