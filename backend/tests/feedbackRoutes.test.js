const request = require("supertest");
const express = require("express");
const db = require("../database");
const multer = require("multer");
const feedbackRoutes = require("../routes/feedbackRoutes");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Required for form data
app.use("/api", feedbackRoutes);

// Mock the database query
jest.mock("../database", () => ({
    query: jest.fn(),
}));

// Mock multer to handle file uploads in tests
jest.mock("multer", () => {
    const mockMulter = () => ({
        single: jest.fn(() => (req, res, next) => {
            req.file = { path: "uploads/testfile.jpg" }; // Simulate file upload
            next();
        }),
    });
    mockMulter.diskStorage = jest.fn();
    return mockMulter;
});

describe("Feedback Routes", () => {
    // Test for submitting feedback
    it("should submit feedback successfully", async () => {
        const feedbackData = {
            user_id: "1",
            username: "testUser",
            feedback_text: "Great service!",
            rating: "5",
        };

        // Mock DB response for successful insertion
        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(null, { affectedRows: 1 });
        });

        const response = await request(app)
            .post("/api/submit-feedback")
            .type("form") // Ensure correct encoding
            .send(feedbackData);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Feedback submitted successfully");
    });

    // Test for missing required fields
    it("should return 400 if any field is missing", async () => {
        const feedbackData = {
            user_id: "1",
            username: "testUser",
            feedback_text: "Great service!",
            // Missing 'rating'
        };

        const response = await request(app)
            .post("/api/submit-feedback")
            .type("form")
            .send(feedbackData);

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("All fields are required");
    });

    // Test for retrieving feedback list
it("should retrieve feedback list", async () => {
    const mockFeedback = [
        { user_id: 1, username: "testUser", feedback_text: "Great service!", rating: 5, created_at: new Date().toISOString() },
        { user_id: 2, username: "testUser2", feedback_text: "Good experience", rating: 4, created_at: new Date().toISOString() },
    ];

    // Mock the database query to return mock feedback
    db.query.mockImplementationOnce((sql, callback) => {
        callback(null, mockFeedback);
    });

    const response = await request(app).get("/api/get-feedback");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    // Convert received timestamps to match mock data format
    const responseFeedback = response.body.feedback.map(feedback => ({
        ...feedback,
        created_at: new Date(feedback.created_at).toISOString()
    }));

    expect(responseFeedback).toEqual(mockFeedback);
});
    // Test for database error when fetching feedback
    it("should return 500 if there is a database error while fetching feedback", async () => {
        db.query.mockImplementationOnce((sql, callback) => {
            callback(new Error("Database error"), null);
        });

        const response = await request(app).get("/api/get-feedback");

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Error retrieving feedback");
    });

    // Test for database error while submitting feedback
    it("should return 500 if there is a database error while submitting feedback", async () => {
        const feedbackData = {
            user_id: "1",
            username: "testUser",
            feedback_text: "Great service!",
            rating: "5",
        };

        db.query.mockImplementationOnce((sql, values, callback) => {
            callback(new Error("Error saving feedback"), null);
        });

        const response = await request(app)
            .post("/api/submit-feedback")
            .type("form")
            .send(feedbackData);

        expect(response.status).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Error saving feedback");
    });
});
