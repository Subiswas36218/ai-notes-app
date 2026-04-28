import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import noteRoutes from "./routes/noteRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", noteRoutes);

const PORT = process.env.PORT || 5000;

app.listen(process.env.PORT || 5001, () => {
  console.log(`Server running`);
});