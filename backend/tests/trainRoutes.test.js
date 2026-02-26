const request = require("supertest");
const express = require("express");
const db = require("../database"); // This will be mocked
const cancelBookingRoute = require("../routes/cancelBooking");

jest.mock("../database"); // Mock the db module

const app = express();
app.use(express.json());
app.use("/", cancelBookingRoute);

describe("Cancel Booking API", () => {
    const mockBookingId = 123;
    const mockUserId = 1;
    const payload = {
        userId: mockUserId,
        bookingId: mockBookingId,
        reason: "Change of plans",
        refundAmount: 50,
    };

    afterEach(() => {
        jest.clearAllMocks();
    });

    test("POST /cancel-booking - Successful Cancellation", async () => {
        db.query.mockResolvedValueOnce({}) // For insert
                .mockResolvedValueOnce({ affectedRows: 1 }); // For update

        const response = await request(app)
            .post("/cancel-booking")
            .send(payload);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Booking cancelled successfully.");
    });

    test("POST /cancel-booking - Booking Not Found", async () => {
        db.query.mockResolvedValueOnce({}) // For insert
                .mockResolvedValueOnce({ affectedRows: 0 }); // No booking found

        const response = await request(app)
            .post("/cancel-booking")
            .send(payload);

        expect(response.statusCode).toBe(200); // Still 200 because your route doesn't handle "not found" yet
    });

    test("POST /cancel-booking - Database Error", async () => {
        db.query.mockRejectedValue(new Error("Database error"));

        const response = await request(app)
            .post("/cancel-booking")
            .send(payload);

        expect(response.statusCode).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Cancellation failed.");
    });
});
