const request = require("supertest");
const express = require("express");
const authRoutes = require("../routes/authRoutes");
const db = require("../database");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

jest.mock("../database");

describe("Auth Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    // Test User Registration
    test("POST /register - Successful Registration", async () => {
        db.query.mockImplementation((query, values, callback) => {
            if (query.startsWith("SELECT")) return callback(null, []);
            if (query.startsWith("INSERT")) return callback(null, { affectedRows: 1 });
        });

        const response = await request(app).post("/api/auth/register").send({
            username: "testuser",
            email: "testuser@example.com",
            phone: "1234567890",
            password: "testpass",
            user_type: "user"
        });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("User registered successfully");
    });

    // Test Login - Invalid Credentials
    test("POST /login - Invalid Password", async () => {
        db.query.mockImplementation((query, values, callback) => {
            if (query.startsWith("SELECT")) return callback(null, [{ username: "testuser", password: "$2b$10$hashedPassword" }]);
        });

        const response = await request(app).post("/api/auth/login").send({
            username: "testuser",
            password: "wrongpass"
        });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Invalid credentials. Try again.");
    });

    // Test Forgot Password - Sends verification code
    test("POST /forgot-password - Sends verification code", async () => {
        db.query.mockImplementation((query, values, callback) => {
            if (query.includes("SELECT")) {
                // Simulate found user
                return callback(null, [{ id: 1, email: "testuser@example.com", phone: "1234567890" }]);
            }
            if (query.includes("INSERT INTO verification_codes")) {
                // Simulate successful insertion of verification code
                return callback(null, { affectedRows: 1 });
            }
        });

        const response = await request(app).post("/api/auth/forgot-password").send({
            emailOrPhone: "testuser@example.com"
        });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Verification code sent successfully");
    });

    // Test Forgot Password - User not found
    test("POST /forgot-password - User not found", async () => {
        db.query.mockImplementation((query, values, callback) => {
            if (query.includes("SELECT")) {
                // Simulate user not found
                return callback(null, []);
            }
        });

        const response = await request(app).post("/api/auth/forgot-password").send({
            emailOrPhone: "nonexistent@example.com"
        });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("User not found with given email or phone");
    });

    // Test Reset Password - Invalid OTP
    test("POST /reset-password - Invalid OTP", async () => {
        const response = await request(app).post("/api/auth/reset-password").send({
            emailOrPhone: "testuser@example.com",
            verificationCode: "123456",
            newPassword: "newsecurepass"
        });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Invalid or expired verification code");
    });
});
