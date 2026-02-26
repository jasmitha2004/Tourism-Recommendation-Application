const request = require("supertest");
const express = require("express");
const cancelBookingRouter = require("../routes/cancelBooking"); // adjust if path differs

// Mock the database
jest.mock("../database", () => ({
    query: jest.fn(),
}));

const db = require("../database");

const app = express();
app.use(express.json());
app.use("/", cancelBookingRouter);

describe("POST /cancel-booking", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should cancel booking successfully", async () => {
        db.query.mockResolvedValueOnce() // for insert
                .mockResolvedValueOnce(); // for update

        const response = await request(app)
            .post("/cancel-booking")
            .send({
                userId: 1,
                bookingId: 101,
                reason: "Change of plans",
                refundAmount: 100.0
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Booking cancelled successfully.");

        expect(db.query).toHaveBeenCalledTimes(2);
        expect(db.query).toHaveBeenCalledWith(
            "INSERT INTO cancelled_details (user_id, booking_id, reason, refund_amount) VALUES (?, ?, ?, ?)",
            [1, 101, "Change of plans", 100.0]
        );
        expect(db.query).toHaveBeenCalledWith(
            "UPDATE bookings SET booking_status = 'Cancelled' WHERE booking_id = ?",
            [101]
        );
    });

    it("should handle database error gracefully", async () => {
        db.query.mockRejectedValue(new Error("Database failure"));

        const response = await request(app)
            .post("/cancel-booking")
            .send({
                userId: 2,
                bookingId: 202,
                reason: "Emergency",
                refundAmount: 150.0
            });

        expect(response.statusCode).toBe(500);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Cancellation failed.");
    });
});
