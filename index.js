import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/dbCon.js";
import userRoute from "./routes/user.route.js";

dotenv.config();

const app = express();

let corsOptions = {
  origin: process.env.Frontend_URL,
  methods: ["GET","POST","PUT","DELETE","PATCH"],
  credentials: true,
};

connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));

// Default route
app.get("/", (req, res) => {
  res.send("Hello World from Express on Vercel 🚀");
});

// Routes
app.use("/api/userRoute", userRoute);

// ❌ ye mat likhna Vercel ke liye
// app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));

// ✅ Vercel ke liye export karna hoga
export default app;
