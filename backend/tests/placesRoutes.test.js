const request = require("supertest");
const express = require("express");
const placesRoutes = require("../routes/placesRoutes");

// Create Express app and mount the routes
const app = express();
app.use(express.json());
app.use("/api", placesRoutes);

// Mock the database
jest.mock("../database", () => ({
    query: jest.fn(),
}));

const db = require("../database");

describe("Places Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should return all places for a valid destination ID", async () => {
        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(null, [
                { place_id: 1, name: "Beach View", destination_id: 2 },
            ]);
        });

        const response = await request(app).get("/api/places/2");

        expect(response.status).toBe(200);
        expect(response.body).toEqual([
            { place_id: 1, name: "Beach View", destination_id: 2 },
        ]);
    });

    it("should return an empty array if no places found", async () => {
        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(null, []);
        });

        const response = await request(app).get("/api/places/999");

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    it("should return 500 if database error occurs", async () => {
        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(new Error("DB error"), null);
        });

        const response = await request(app).get("/api/places/2");

        expect(response.status).toBe(500);
        expect(response.body).toEqual({ error: "Internal Server Error" });
    });
});
