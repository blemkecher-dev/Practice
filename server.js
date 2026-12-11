import express from "express";
import "dotenv/config";
import sequelize from "./config/db.js";
import "./models/index.js";
import authorRoutes from "./routes/authorRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
app.use(express.json());

app.use("/api/authors", authorRoutes);
app.use("/api/books", bookRoutes);

const port = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
  });