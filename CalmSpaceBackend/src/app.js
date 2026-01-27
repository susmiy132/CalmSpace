

// // src/app.js
// import express from "express";
// import userRoutes from "./routes/userRoutes.js";
// import meditationRoutes from "./routes/meditationRoutes.js";
// import progressRoutes from "./routes/progressRoutes.js";
// import journalRoutes from "./routes/journalRoutes.js";
// import appointmentRoutes from "./routes/appointmentRoutes.js";
// import notificationRoutes from "./routes/notificationRoutes.js";
// import chatRoutes from "./routes/chatRoutes.js";

// const app = express();

// // Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Routes
// app.use("/api/users", userRoutes);
// app.use("/api/meditations", meditationRoutes);
// app.use("/api/journals", journalRoutes);
// app.use("/api/appointments", appointmentRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/progress", progressRoutes);
// app.use("/api/chat", chatRoutes);

// // Root route
// app.get("/", (req, res) => {
//   res.send("CalmSpace Backend Running");
// });

// export default app;

// src/app.js
import express from "express";
import cors from "cors"; // <-- import cors
import userRoutes from "./routes/userRoutes.js";
import meditationRoutes from "./routes/meditationRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import journalRoutes from "./routes/journalRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

// ✅ CORS middleware
app.use(cors({
  origin: 'http://localhost:5173', // your React frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true, // if you need cookies/auth headers
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/users", userRoutes);
app.use("/api/meditations", meditationRoutes);
app.use("/api/journals", journalRoutes);
app.use("/api/appointments", appointmentRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/progress", progressRoutes);
// app.use("/api/chat", chatRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("CalmSpace Backend Running");
});

export default app;

