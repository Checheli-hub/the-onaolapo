const express = require("express");
const Subscriber = require("./models/Subscriber");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });

app.get("/", (req, res) => {
  res.send("The Onaolapo backend is running!");
});

app.get("/api", (req, res) => {
  res.json({
    message: "Welcome to The Onaolapo API",
    status: "success",
  });
});

app.post("/api/newsletter", async (req, res) => {
  try {
    const { email, consentGiven } = req.body;
    if (consentGiven !== true) {
      return res.status(400).json({
        message: "Please agree to receive newsletter updates.",
      });
    }

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        message: "A valid email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please provide a valid email address.",
      });
    }

    const existingSubscriber = await Subscriber.findOne({
      email: normalizedEmail,
    });

    if (existingSubscriber) {
      if (existingSubscriber.isSubscribed) {
        return res.status(409).json({
          message: "This email is already subscribed.",
        });
      }

      existingSubscriber.isSubscribed = true;
      existingSubscriber.unsubscribedAt = null;
      existingSubscriber.subscribedAt = new Date();
      existingSubscriber.consentGiven = true;
      existingSubscriber.consentDate = new Date();

      await existingSubscriber.save();

      return res.status(200).json({
        message: "Welcome back! You have successfully resubscribed.",
      });
    }

    const newSubscriber = await Subscriber.create({
      email: normalizedEmail,
      consentGiven: true,
      consentDate: new Date(),
    });

    res.status(201).json({
      message: "Newsletter subscription successful!",
      subscriber: newSubscriber,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong.",
      error: error.message,
    });
  }
});

app.post("/api/newsletter/unsubscribe", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        message: "A valid email is required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const subscriber = await Subscriber.findOne({
      email: normalizedEmail,
    });

    if (!subscriber) {
      return res.status(404).json({
        message: "Email address not found.",
      });
    }

    if (!subscriber.isSubscribed) {
      return res.status(400).json({
        message: "This email is already unsubscribed.",
      });
    }

    subscriber.isSubscribed = false;
    subscriber.unsubscribedAt = new Date();

    await subscriber.save();

    res.status(200).json({
      message: "You have successfully unsubscribed.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong.",
      error: error.message,
    });
  }
});
const verifyAdmin = (req, res, next) => {
  const adminKey = req.headers["x-admin-key"];

  if (!adminKey || adminKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({
      message: "Unauthorized access.",
    });
  }

  next();
};

app.get("/api/newsletter/subscribers", verifyAdmin, async (req, res) => {
  try {
    const subscribers = await Subscriber.find({
      isSubscribed: true,
    }).select("email subscribedAt");

    res.status(200).json({
      count: subscribers.length,
      subscribers,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to retrieve subscribers.",
      error: error.message,
    });
  }
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
