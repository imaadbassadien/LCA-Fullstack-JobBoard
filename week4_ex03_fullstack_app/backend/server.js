import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jobRoutes from "./routes/jobRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use(jobRoutes);

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
