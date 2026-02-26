const request = require("supertest");
const express = require("express");
const db = require("../database");
const recommendRoutes = require("../routes/recommendationRoutes");

const app = express();
app.use(express.json());
app.use("/api", recommendRoutes);

jest.mock("../database");

describe("Recommendation Routes API", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    

    // ✅ Test for Guide Recommendations - Database Error
    test("GET /api/recommend-guides/:traveler_id - Should return 500 on DB error", async () => {
        db.query.mockImplementation((sql, params, callback) => {
            callback(new Error("Database error"), null);
        });

        const response = await request(app).get("/api/recommend-guides/5");

        expect(response.status).toBe(500);
        expect(response.body).toEqual({ error: "Database query failed" });
        expect(db.query).toHaveBeenCalledTimes(1);
    });

    

    // ✅ Test for Place Recommendations - Database Error
    test("GET /api/recommend-places/:traveler_id - Should return 500 on DB error", async () => {
        db.query.mockImplementation((sql, params, callback) => {
            callback(new Error("Database error"), null);
        });

        const response = await request(app).get("/api/recommend-places/5");

        expect(response.status).toBe(500);
        expect(response.body).toEqual({ error: "Database query failed" });
        expect(db.query).toHaveBeenCalledTimes(1);
    });
});
