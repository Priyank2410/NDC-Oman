const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer")
const dotenv = require("dotenv")

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


// SMTP transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// get route
app.get("/", (req, res) => {
    res.send("NDC Oman Backend is working!");
});

// POST route 
app.post("/send-email", async (req, res) => {
    try {
        const { name, email, contactNo , interestedProducts, message } = req.body;

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: "New Contact Form Submission",
            text: `
                New contact form submission:
               
                Name: ${name}
                Email: ${email}
                Contact No: ${contactNo}
                Interested Products: ${interestedProducts}
                Message: ${message}
            `
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({
            success: true,
            message: "Email sent successfully!"
        });

    } catch (error) {
        console.log("Email Error:", error);

        res.status(500).json({
            success: false,
            message: "Email sending failed!"
        });
    }
});    

// Test SMTP connection
transporter.verify((error, success) => {
    if (error) {
        console.log("SMTP Error:", error);
    } else {
        console.log("SMTP connection successful!");
    }
});

// app.get("/api/test", (req, res) => {
//     res.json({
//         message: "CORS is working successfully!"
//     });
// });

const PORT = process.env.PORT || 2000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});