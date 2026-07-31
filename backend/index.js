import express from "express";
import "dotenv/config";
import cors from 'cors';
import morgan from "morgan";
import authRoutes from "./routes/auth.route.js";
import rideRoutes from "./routes/ride.route.js";
import riderequestRoutes from "./routes/rideRequest.route.js";
import connectDB from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(morgan("dev"))

app.use("/api/auth", authRoutes);
app.use("/api/ride", rideRoutes);
app.use("/api/riderequest", riderequestRoutes);

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
