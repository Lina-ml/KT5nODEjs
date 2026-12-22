import express from "express";
import path from "path";

import userRouter from "./src/routes/userRoute.js";
import connect from "./src/config/db.js";
import foodRouter from "./src/route/foodRoute.js";



import { fileURLToPath } from "url";
import fileUpload from "express-fileupload";
import CategoryRoute from "./src/routes/categoryRoute.js";
import foodRouter from "./src/route/foodRoute.js";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use(cors());
connect();

app.use("/api/category", CategoryRoute);
app.use("/api/food", foodRouter);
app.use("/api/user", userRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен:", "http://localhost:5000");
});
