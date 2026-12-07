require("dotenv").config();
const express = require("express");
const Volunteer = require("./models/Volunteer");
const YouthProgramme = require("./models/YouthProgramme");
const Partnership = require("./models/Partnership");
const Subscriber = require("./models/Subscriber");
const Admin = require("./models/Admin");
const Episode = require("./models/Episode");
const HomeVideo = require("./models/HomeVideo");
const IntroVideo = require("./models/IntroVideo");
const upload = require("./middleware/upload");
const uploadToCloudinary = require("./utils/uploadToCloudinary");
const { deleteFromCloudinary } = require("./utils/uploadToCloudinary");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const verifyAdminToken = require("./middleware/verifyAdminToken");
const mongoose = require("mongoose");
const cors = require("cors");
const crypto = require("crypto");
const cookieParser = require("cookie-parser");
const sendEmail = require("./utils/sendEmail");
const {
  welcomeEmailTemplate,
  newsletterBroadcastTemplate,
  adminNotificationTemplate,
  volunteerNotificationTemplate,
  youthProgrammeNotificationTemplate,
  partnershipNotificationTemplate,
} = require("./utils/emailTemplates");
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });

app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign({ adminId: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login successful.",
      admin: {
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to log in.",
    });
  }
});

app.get("/api/admin/me", verifyAdminToken, async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.adminId).select("email");

    if (!admin) {
      return res.status(401).json({
        message: "Admin account not found.",
      });
    }

    res.status(200).json({
      admin,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to verify admin session.",
    });
  }
});

app.put("/api/admin/change-password", verifyAdminToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "New password must be at least 8 characters long.",
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message:
          "Your new password must be different from your current password.",
      });
    }

    const admin = await Admin.findById(req.admin.adminId);

    if (!admin) {
      return res.status(404).json({
        message: "Admin account not found.",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      admin.password,
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Your current password is incorrect.",
      });
    }

    admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();

    res.status(200).json({
      message: "Password changed successfully.",
    });
  } catch (error) {
    console.error("Change password error:", error);

    res.status(500).json({
      message: "Unable to change password.",
    });
  }
});

app.post("/api/admin/logout", (req, res) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  res.status(200).json({
    message: "Logged out successfully.",
  });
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

app.post("/api/volunteer", async (req, res) => {
  try {
    const { fullName, email, phone, location, interest, skills, motivation } =
      req.body;

    const newVolunteer = await Volunteer.create({
      fullName,
      email,
      phone,
      location,
      interest,
      skills,
      motivation,
    });

    try {
      await sendEmail({
        to: [{ email: process.env.BREVO_NOTIFICATION_EMAIL }],
        ...volunteerNotificationTemplate(newVolunteer),
      });

      console.log("Volunteer notification sent successfully.");
    } catch (emailError) {
      console.error("Volunteer notification failed:", emailError.message);
    }

    res.status(201).json({
      message: "Your volunteer application was submitted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while submitting your application.",
      error: error.message,
    });
  }
});

app.post("/api/youth-programmes", async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      location,
      applicantType,
      guardianName,
      guardianPhone,
      programmeInterest,
      message,
    } = req.body;

    const newApplication = await YouthProgramme.create({
      fullName,
      email,
      phone,
      location,
      applicantType,
      guardianName,
      guardianPhone,
      programmeInterest,
      message,
    });

    try {
      await sendEmail({
        to: [{ email: process.env.BREVO_NOTIFICATION_EMAIL }],
        ...youthProgrammeNotificationTemplate(newApplication),
      });

      console.log("Youth programme notification sent successfully.");
    } catch (emailError) {
      console.error("Youth programme notification failed:", emailError.message);
    }

    res.status(201).json({
      message: "Your youth programme enquiry was submitted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while submitting your enquiry.",
      error: error.message,
    });
  }
});

app.post("/api/partnership", async (req, res) => {
  try {
    const {
      organisationName,
      contactPerson,
      email,
      phone,
      location,
      organisationType,
      partnershipIdea,
    } = req.body;

    const newPartnership = await Partnership.create({
      organisationName,
      contactPerson,
      email,
      phone,
      location,
      organisationType,
      partnershipIdea,
    });

    try {
      await sendEmail({
        to: [{ email: process.env.BREVO_NOTIFICATION_EMAIL }],
        ...partnershipNotificationTemplate(newPartnership),
      });

      console.log("Partnership notification sent successfully.");
    } catch (emailError) {
      console.error("Partnership notification failed:", emailError.message);
    }

    res.status(201).json({
      message: "Your partnership enquiry was submitted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong while submitting your enquiry.",
      error: error.message,
    });
  }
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
      existingSubscriber.unsubscribeToken = crypto
        .randomBytes(32)
        .toString("hex");

      await existingSubscriber.save();

      try {
        await sendEmail({
          to: [{ email: normalizedEmail }],
          ...welcomeEmailTemplate(
            normalizedEmail,
            existingSubscriber.unsubscribeToken,
          ),
        });
      } catch (emailError) {
        console.error("Welcome email failed:", emailError.message);
      }

      try {
        await sendEmail({
          to: [{ email: process.env.BREVO_NOTIFICATION_EMAIL }],
          ...adminNotificationTemplate(normalizedEmail),
        });

        console.log("Admin notification sent successfully.");
      } catch (emailError) {
        console.error("Admin notification failed:", emailError.message);
      }

      return res.status(200).json({
        message: "Welcome back! You have successfully resubscribed.",
      });
    }

    const newSubscriber = await Subscriber.create({
      email: normalizedEmail,
      consentGiven: true,
      consentDate: new Date(),
      unsubscribeToken: crypto.randomBytes(32).toString("hex"),
    });
    try {
      await sendEmail({
        to: [{ email: normalizedEmail }],
        ...welcomeEmailTemplate(
          normalizedEmail,
          newSubscriber.unsubscribeToken,
        ),
      });
    } catch (emailError) {
      console.error("Welcome email failed:", emailError.message);
    }

    try {
      await sendEmail({
        to: [{ email: process.env.BREVO_NOTIFICATION_EMAIL }],
        ...adminNotificationTemplate(normalizedEmail),
      });

      console.log("Admin notification sent successfully.");
    } catch (emailError) {
      console.error("Admin notification failed:", emailError.message);
    }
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
    const { token } = req.body;

    if (!token || typeof token !== "string") {
      return res.status(400).json({
        message: "A valid unsubscribe token is required.",
      });
    }

    const subscriber = await Subscriber.findOne({
      unsubscribeToken: token,
    });

    if (!subscriber) {
      return res.status(404).json({
        message: "Invalid unsubscribe link.",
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
app.get("/api/admin/subscribers", verifyAdminToken, async (req, res) => {
  try {
    const subscribers = await Subscriber.find()
      .select(
        "email subscribedAt isSubscribed unsubscribedAt consentDate consentGiven",
      )
      .sort({ subscribedAt: -1 });

    const totalSubscribers = await Subscriber.countDocuments({
      isSubscribed: true,
    });

    const unsubscribedCount = await Subscriber.countDocuments({
      isSubscribed: false,
    });

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const newSubscribers = await Subscriber.countDocuments({
      isSubscribed: true,
      subscribedAt: { $gte: sevenDaysAgo },
    });

    res.status(200).json({
      totalSubscribers,
      unsubscribedCount,
      newSubscribers,
      subscribers,
    });
  } catch (error) {
    console.error("Fetch admin subscribers error:", error);

    res.status(500).json({
      message: "Unable to retrieve subscribers.",
    });
  }
});

app.post(
  "/api/admin/newsletter/broadcast",
  verifyAdminToken,
  async (req, res) => {
    try {
      const { subject, message } = req.body;

      if (!subject?.trim() || !message?.trim()) {
        return res.status(400).json({
          message: "Subject and message are required.",
        });
      }

      if (subject.trim().length > 150 || message.trim().length > 10000) {
        return res.status(400).json({
          message: "Subject or message exceeds the allowed length.",
        });
      }

      const subscribers = await Subscriber.find({
        isSubscribed: true,
        consentGiven: true,
      });

      if (subscribers.length === 0) {
        return res.status(200).json({
          message: "There are no active, consented subscribers to email.",
          total: 0,
          sent: 0,
          failed: 0,
        });
      }

      let sent = 0;
      let failed = 0;

      for (const subscriber of subscribers) {
        try {
          if (!subscriber.unsubscribeToken) {
            subscriber.unsubscribeToken = crypto
              .randomBytes(32)
              .toString("hex");
            await subscriber.save();
          }

          const unsubscribeUrl = `${process.env.FRONTEND_URL}/unsubscribe?token=${subscriber.unsubscribeToken}`;

          const emailTemplate = newsletterBroadcastTemplate(
            subject.trim(),
            message.trim(),
            unsubscribeUrl,
          );

          await sendEmail({
            to: [{ email: subscriber.email }],
            ...emailTemplate,
          });

          sent++;
        } catch (error) {
          failed++;
          console.error(
            `Newsletter delivery failed for ${subscriber.email}:`,
            error.response?.data || error.message,
          );
        }
      }

      res.status(200).json({
        message: "Newsletter broadcast completed.",
        total: subscribers.length,
        sent,
        failed,
      });
    } catch (error) {
      console.error("Newsletter broadcast error:", error);

      res.status(500).json({
        message: "Unable to send newsletter.",
      });
    }
  },
);

app.get("/api/admin/overview", verifyAdminToken, async (req, res) => {
  try {
    const [
      totalEpisodes,
      publishedEpisodes,
      unpublishedEpisodes,
      totalHomeVideos,
      totalSubscribers,
      unsubscribedSubscribers,
      recentEpisodes,
      recentHomeVideos,
    ] = await Promise.all([
      Episode.countDocuments(),
      Episode.countDocuments({ published: true }),
      Episode.countDocuments({ published: false }),
      HomeVideo.countDocuments(),
      Subscriber.countDocuments({ isSubscribed: true }),
      Subscriber.countDocuments({ isSubscribed: false }),
      Episode.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("title category published createdAt"),
      HomeVideo.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("title category createdAt"),
    ]);

    res.status(200).json({
      statistics: {
        totalEpisodes,
        publishedEpisodes,
        unpublishedEpisodes,
        totalHomeVideos,
        totalSubscribers,
        unsubscribedSubscribers,
      },
      recentEpisodes,
      recentHomeVideos,
    });
  } catch (error) {
    console.error("Admin overview error:", error);

    res.status(500).json({
      message: "Unable to load dashboard overview.",
    });
  }
});

app.get("/api/episodes", async (req, res) => {
  try {
    const episodes = await Episode.find({ published: true }).sort({
      featured: -1,
      createdAt: -1,
    });

    res.status(200).json({ episodes });
  } catch (error) {
    console.error("Fetch public episodes error:", error);

    res.status(500).json({
      message: "Failed to fetch episodes.",
    });
  }
});
app.get("/api/admin/episodes", verifyAdminToken, async (req, res) => {
  try {
    const episodes = await Episode.find().sort({ createdAt: -1 });

    res.status(200).json({ episodes });
  } catch (error) {
    console.error("Fetch admin episodes error:", error);

    res.status(500).json({
      message: "Failed to fetch episodes.",
    });
  }
});

app.put(
  "/api/admin/episodes/:id",
  verifyAdminToken,
  upload.single("thumbnail"),
  async (req, res) => {
    try {
      const {
        title,
        category,
        presenter,
        shortDescription,
        description,
        videoUrl,
        featured,
        published,
      } = req.body;

      if (
        !title ||
        !category ||
        !presenter ||
        !shortDescription ||
        !description ||
        !videoUrl
      ) {
        return res.status(400).json({
          message: "Please fill in all required fields.",
        });
      }

      const episode = await Episode.findById(req.params.id);

      if (!episode) {
        return res.status(404).json({
          message: "Episode not found.",
        });
      }

      const oldThumbnailPublicId = episode.thumbnail.publicId;

      episode.title = title;
      episode.category = category;
      episode.presenter = presenter;
      episode.shortDescription = shortDescription;
      episode.description = description;
      episode.videoUrl = videoUrl;
      episode.featured = featured === "true";
      episode.published = published !== "false";

      if (req.file) {
        const newThumbnail = await uploadToCloudinary(req.file, "episodes");

        episode.thumbnail = newThumbnail;
      }

      await episode.save();

      if (req.file && oldThumbnailPublicId) {
        try {
          await deleteFromCloudinary(oldThumbnailPublicId);
        } catch (error) {
          console.error("Old episode thumbnail deletion error:", error);
        }
      }

      res.status(200).json({
        message: "Episode updated successfully.",
        episode,
      });
    } catch (error) {
      console.error("Episode update error:", error);

      res.status(500).json({
        message: "Failed to update episode.",
      });
    }
  },
);

app.delete("/api/admin/episodes/:id", verifyAdminToken, async (req, res) => {
  try {
    const episode = await Episode.findById(req.params.id);

    if (!episode) {
      return res.status(404).json({
        message: "Episode not found.",
      });
    }

    const thumbnailPublicId = episode.thumbnail.publicId;

    await Episode.findByIdAndDelete(req.params.id);

    if (thumbnailPublicId) {
      try {
        await deleteFromCloudinary(thumbnailPublicId);
      } catch (error) {
        console.error("Episode thumbnail deletion error:", error);
      }
    }

    res.status(200).json({
      message: "Episode deleted successfully.",
    });
  } catch (error) {
    console.error("Episode deletion error:", error);

    res.status(500).json({
      message: "Failed to delete episode.",
    });
  }
});

app.post(
  "/api/admin/episodes",
  verifyAdminToken,
  upload.single("thumbnail"),
  async (req, res) => {
    try {
      const {
        title,
        category,
        presenter,
        shortDescription,
        description,
        videoUrl,
        featured,
        published,
      } = req.body;

      if (
        !title ||
        !category ||
        !presenter ||
        !shortDescription ||
        !description ||
        !videoUrl
      ) {
        return res.status(400).json({
          message: "Please fill in all required fields.",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Please upload an episode thumbnail.",
        });
      }

      const thumbnail = await uploadToCloudinary(req.file, "episodes");

      const episode = await Episode.create({
        title,
        category,
        presenter,
        shortDescription,
        description,
        videoUrl,
        thumbnail,
        featured: featured === "true",
        published: published !== "false",
      });

      res.status(201).json({
        message: "Episode created successfully.",
        episode,
      });
    } catch (error) {
      console.error("Episode creation error:", error);

      res.status(500).json({
        message: "Failed to create episode.",
      });
    }
  },
);

app.get("/api/home-videos", async (req, res) => {
  try {
    const homeVideos = await HomeVideo.find().sort({ createdAt: -1 }).limit(3);

    res.status(200).json({ homeVideos });
  } catch (error) {
    console.error("Fetch home videos error:", error);

    res.status(500).json({
      message: "Failed to fetch home videos.",
    });
  }
});

app.get("/api/admin/home-videos", verifyAdminToken, async (req, res) => {
  try {
    const homeVideos = await HomeVideo.find().sort({ createdAt: -1 });

    res.status(200).json({ homeVideos });
  } catch (error) {
    console.error("Fetch admin home videos error:", error);

    res.status(500).json({
      message: "Failed to fetch Home videos.",
    });
  }
});

app.put(
  "/api/admin/home-videos/:id",
  verifyAdminToken,
  upload.single("thumbnail"),
  async (req, res) => {
    try {
      const { title, category, videoUrl } = req.body;

      if (!title || !category || !videoUrl) {
        return res.status(400).json({
          message: "Please fill in all required fields.",
        });
      }

      const homeVideo = await HomeVideo.findById(req.params.id);

      if (!homeVideo) {
        return res.status(404).json({
          message: "Home video not found.",
        });
      }

      const oldThumbnailPublicId = homeVideo.thumbnail.publicId;

      homeVideo.title = title;
      homeVideo.category = category;
      homeVideo.videoUrl = videoUrl;

      if (req.file) {
        const newThumbnail = await uploadToCloudinary(req.file, "home-videos");

        homeVideo.thumbnail = newThumbnail;
      }

      await homeVideo.save();

      if (req.file && oldThumbnailPublicId) {
        try {
          await deleteFromCloudinary(oldThumbnailPublicId);
        } catch (error) {
          console.error("Old thumbnail deletion error:", error);
        }
      }

      res.status(200).json({
        message: "Home video updated successfully.",
        homeVideo,
      });
    } catch (error) {
      console.error("Home video update error:", error);

      res.status(500).json({
        message: "Failed to update Home video.",
      });
    }
  },
);

app.delete("/api/admin/home-videos/:id", verifyAdminToken, async (req, res) => {
  try {
    const homeVideo = await HomeVideo.findById(req.params.id);

    if (!homeVideo) {
      return res.status(404).json({
        message: "Home video not found.",
      });
    }

    const thumbnailPublicId = homeVideo.thumbnail.publicId;

    await HomeVideo.findByIdAndDelete(req.params.id);

    if (thumbnailPublicId) {
      try {
        await deleteFromCloudinary(thumbnailPublicId);
      } catch (error) {
        console.error("Home video thumbnail deletion error:", error);
      }
    }

    res.status(200).json({
      message: "Home video deleted successfully.",
    });
  } catch (error) {
    console.error("Home video deletion error:", error);

    res.status(500).json({
      message: "Failed to delete Home video.",
    });
  }
});

app.post(
  "/api/admin/home-videos",
  verifyAdminToken,
  upload.single("thumbnail"),
  async (req, res) => {
    try {
      const { title, category, videoUrl } = req.body;

      if (!title || !category || !videoUrl) {
        return res.status(400).json({
          message: "Please fill in all required fields.",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Please upload a video thumbnail.",
        });
      }

      const thumbnail = await uploadToCloudinary(req.file, "home-videos");

      const homeVideo = await HomeVideo.create({
        title,
        category,
        videoUrl,
        thumbnail,
      });

      res.status(201).json({
        message: "Home video created successfully.",
        homeVideo,
      });
    } catch (error) {
      console.error("Home video creation error:", error);

      res.status(500).json({
        message: "Failed to create home video.",
      });
    }
  },
);

const isValidYouTubeUrl = (videoUrl) => {
  try {
    const url = new URL(videoUrl);

    const validHosts = [
      "youtube.com",
      "www.youtube.com",
      "m.youtube.com",
      "youtu.be",
      "youtube-nocookie.com",
      "www.youtube-nocookie.com",
    ];

    return (
      ["http:", "https:"].includes(url.protocol) &&
      validHosts.includes(url.hostname)
    );
  } catch {
    return false;
  }
};

app.get("/api/intro-videos/:section", async (req, res) => {
  try {
    const { section } = req.params;

    if (!["home", "episodes"].includes(section)) {
      return res.status(400).json({
        message: "Invalid introduction video section.",
      });
    }

    const introVideo = await IntroVideo.findOne({ section });

    res.status(200).json({ introVideo });
  } catch (error) {
    console.error("Fetch introduction video error:", error);

    res.status(500).json({
      message: "Failed to fetch introduction video.",
    });
  }
});

app.get(
  "/api/admin/intro-videos/:section",
  verifyAdminToken,
  async (req, res) => {
    try {
      const { section } = req.params;

      if (!["home", "episodes"].includes(section)) {
        return res.status(400).json({
          message: "Invalid introduction video section.",
        });
      }

      const introVideo = await IntroVideo.findOne({ section });

      res.status(200).json({ introVideo });
    } catch (error) {
      console.error("Fetch admin introduction video error:", error);

      res.status(500).json({
        message: "Failed to fetch introduction video.",
      });
    }
  },
);

app.put(
  "/api/admin/intro-videos/:section",
  verifyAdminToken,
  async (req, res) => {
    try {
      const { section } = req.params;
      const { videoUrl } = req.body;

      if (!["home", "episodes"].includes(section)) {
        return res.status(400).json({
          message: "Invalid introduction video section.",
        });
      }

      if (!videoUrl || !isValidYouTubeUrl(videoUrl.trim())) {
        return res.status(400).json({
          message: "Please provide a valid YouTube video URL.",
        });
      }

      const introVideo = await IntroVideo.findOneAndUpdate(
        { section },
        {
          $set: {
            videoUrl: videoUrl.trim(),
          },
        },
        {
          new: true,
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );

      res.status(200).json({
        message: "Introduction video saved successfully.",
        introVideo,
      });
    } catch (error) {
      console.error("Save introduction video error:", error);

      res.status(500).json({
        message: "Failed to save introduction video.",
      });
    }
  },
);

app.put(
  "/api/admin/intro-videos/:section/poster",
  verifyAdminToken,
  upload.single("poster"),
  async (req, res) => {
    try {
      const { section } = req.params;

      if (!["home", "episodes"].includes(section)) {
        return res.status(400).json({
          message: "Invalid introduction video section.",
        });
      }

      if (!req.file) {
        return res.status(400).json({
          message: "Please upload a poster image.",
        });
      }

      const introVideo = await IntroVideo.findOne({ section });

      if (!introVideo) {
        return res.status(404).json({
          message: "Please save the introduction video first.",
        });
      }

      const newPoster = await uploadToCloudinary(req.file, "intro-posters");

      const oldPosterPublicId = introVideo.poster?.publicId;

      introVideo.poster = newPoster;

      await introVideo.save();

      if (oldPosterPublicId) {
        try {
          await deleteFromCloudinary(oldPosterPublicId);
        } catch (error) {
          console.error("Old intro poster deletion error:", error);
        }
      }

      res.status(200).json({
        message: "Introduction poster updated successfully.",
        introVideo,
      });
    } catch (error) {
      console.error("Introduction poster upload error:", error);

      res.status(500).json({
        message: "Failed to upload introduction poster.",
      });
    }
  },
);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
